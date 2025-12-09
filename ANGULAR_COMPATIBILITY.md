# Angular Version Compatibility

## ✅ Angular 20+ Compatibility

All examples in this workshop are **fully compatible with Angular 20+**.

## Features Used

### ✅ Standalone Components (Angular 14+)
- All examples use standalone components
- Compatible with Angular 14, 15, 16, 17, 18, 19, 20+
- No NgModules required

### ✅ inject() Function (Angular 14+)
- Modern dependency injection pattern
- Replaces constructor injection
- Fully supported in Angular 20+

### ✅ Reactive Forms (Angular 2+)
- FormBuilder, FormGroup, FormControl, FormArray
- All features work in Angular 20+
- No breaking changes

### ✅ Template-Driven Forms (Angular 2+)
- FormsModule, ngModel, ngForm
- Fully compatible with Angular 20+
- No breaking changes

### ✅ Typed Forms (Angular 14+)
- FormBuilder.group<T>() with generics
- nonNullable option
- Fully compatible with Angular 20+

### ✅ Validators (Angular 2+)
- Built-in validators (required, email, minLength, etc.)
- Custom validators
- Async validators
- All work in Angular 20+

## Code Patterns

All code examples use:
- ✅ Standalone components with `imports` array
- ✅ `inject()` for dependency injection
- ✅ Modern TypeScript features
- ✅ No deprecated APIs
- ✅ No NgModules

## Testing Compatibility

To verify compatibility with Angular 20+:

1. **Create a new Angular 20+ project:**
   ```bash
   ng new test-project --version=20
   cd test-project
   ```

2. **Copy any example from `stackblitz-templates/`**

3. **Run the project:**
   ```bash
   ng serve
   ```

All examples should work without modification.

## Version-Specific Notes

### Angular 18+
- All features work as expected
- Standalone components are the default
- `inject()` is the recommended pattern

### Angular 19+
- All features work as expected
- No breaking changes to forms API

### Angular 20+
- All features work as expected
- Forms API remains stable
- All patterns are forward-compatible

## Migration Notes

If you're using an older Angular version:

### From Angular 13 or earlier:
- Convert NgModule-based components to standalone
- Replace constructor injection with `inject()`
- Update imports to use `imports` array

### From Angular 14-17:
- Examples should work as-is
- Consider using typed forms for better type safety

## Deprecated Features (NOT Used)

This workshop does NOT use any deprecated features:
- ❌ NgModules (replaced by standalone components)
- ❌ Constructor injection (replaced by inject())
- ❌ Legacy forms API (all examples use modern API)

## Future-Proof Patterns

All examples follow Angular's recommended patterns:
- ✅ Standalone components
- ✅ inject() for DI
- ✅ Reactive forms (preferred for complex forms)
- ✅ TypeScript strict mode compatible
- ✅ Modern ES6+ features

## Questions?

If you encounter any compatibility issues:
1. Check your Angular version: `ng version`
2. Ensure you're using standalone components
3. Verify TypeScript version compatibility
4. Check Angular's migration guide for your version

## Summary

✅ **All examples are compatible with Angular 20+**
✅ **No deprecated features used**
✅ **Follows Angular best practices**
✅ **Future-proof code patterns**

