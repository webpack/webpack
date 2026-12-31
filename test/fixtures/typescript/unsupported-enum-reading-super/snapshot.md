## blanks: errors

```
error[29,33]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,59] sourceType="module"
  body: ClassDeclaration[0,58]
    id: Identifier[6,7] name="A"
    superClass: Identifier[16,17] name="B"
    body: ClassBody[18,58]
      body: MethodDefinition[21,56] kind="method"
        key: Identifier[21,22] name="c"
        value: FunctionExpression[22,56]
          body: BlockStatement[25,56]
            body: TSEnumDeclaration[29,53]
              id: Identifier[34,35] name="D"
              body: TSEnumBody[36,53]
                members: TSEnumMember[38,51]
                  id: Identifier[38,39] name="e"
                  initializer: CallExpression[42,51]
                    callee: MemberExpression[42,49]
                      object: Super[42,47]
                      property: Identifier[48,49] name="f"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
class A extends B {
  c() {
    enum D {
      e = super.f(),
    }
  }
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
class A extends B{c(){enum D{e=super.f()}}}
```
