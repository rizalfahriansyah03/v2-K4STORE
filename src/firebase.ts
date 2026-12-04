import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  reauthenticateWithPopup,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import blueprint from '../firebase-blueprint.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const workspaceProvider = new GoogleAuthProvider();

// Google Workspace Scopes configured for Google Drive & Google Sheets
const SCOPES = [
  'https://www.googleapis.com/auth/drive.readonly',
  'https://www.googleapis.com/auth/spreadsheets',
];

SCOPES.forEach((scope) => workspaceProvider.addScope(scope));

export const BOOTSTRAPPED_ADMIN_EMAIL = 'rizalfahriansyah03@gmail.com';

// In-memory cache for Google Workspace OAuth access token (never stored in localStorage/sessionStorage)
let isSigningIn = false;
let cachedAccessToken: string | null = null;

export function getAccessToken(): string | null {
  return cachedAccessToken;
}

export function clearAccessToken(): void {
  cachedAccessToken = null;
}

export function getIsSigningIn(): boolean {
  return isSigningIn;
}

// ============================================================================
// Defensive Payload Validation Synced Verbatim with firebase-blueprint.json
// ============================================================================
const productProps = blueprint.entities.Product.properties;
const transactionProps = blueprint.entities.Transaction.properties;

export const PRODUCT_CONSTRAINTS = {
  skuMin: productProps.sku.minLength,
  skuMax: productProps.sku.maxLength,
  skuPattern: new RegExp(productProps.sku.pattern),
  nameMin: productProps.name.minLength,
  nameMax: productProps.name.maxLength,
  categories: productProps.category.enum,
  unitMin: productProps.unit.minLength,
  unitMax: productProps.unit.maxLength,
  supplierMin: productProps.supplier.minLength,
  supplierMax: productProps.supplier.maxLength,
};

export const TRANSACTION_CONSTRAINTS = {
  invoiceMin: transactionProps.invoiceNumber.minLength,
  invoiceMax: transactionProps.invoiceNumber.maxLength,
  invoicePattern: new RegExp(transactionProps.invoiceNumber.pattern),
  customerNameMax: transactionProps.customerName.maxLength,
  cashierNameMax: transactionProps.cashierName.maxLength,
  itemsSummaryMax: transactionProps.itemsSummary.maxLength,
  paymentMethods: transactionProps.paymentMethod.enum,
  paymentRefPattern: new RegExp(transactionProps.paymentReference.pattern),
};

export function sanitizeSku(raw: string): string {
  const cleaned = raw.toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, PRODUCT_CONSTRAINTS.skuMax);
  return cleaned.length >= PRODUCT_CONSTRAINTS.skuMin ? cleaned : `SKU-${Date.now().toString().slice(-6)}`;
}

export async function signInWithGoogle(connectWorkspace = false): Promise<{
  user: User;
  accessToken: string | null;
}> {
  try {
    isSigningIn = true;
    const user = auth.currentUser;
    const result = connectWorkspace && user
      ? await reauthenticateWithPopup(user, workspaceProvider)
      : await signInWithPopup(auth, connectWorkspace ? workspaceProvider : googleProvider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    cachedAccessToken = connectWorkspace ? credential?.accessToken ?? null : null;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
}

export async function signOutUser() {
  await signOut(auth);
  cachedAccessToken = null;
}
