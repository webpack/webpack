## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] privateId[17,19|18,19]="m" ([19,20] )[20,21] {[22,23] }[23,24] name[25,31] {[32,33] name[34,35] .[35,36] privateId[36,38|37,38]="m" ([38,39] )[39,40] ;[40,41] }[42,43] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: ClassDeclaration[0,45]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,45]
      body[0]: MethodDefinition[10,24] static kind="method"
        key: PrivateIdentifier[17,19] name="m"
        value: FunctionExpression[19,24]
          body: BlockStatement[22,24]
      body[1]: StaticBlock[25,43]
        body: ExpressionStatement[34,41]
          expression: CallExpression[34,40]
            callee: MemberExpression[34,38]
              object: Identifier[34,35] name="C"
              property: PrivateIdentifier[36,38] name="m"
```

## prints {"mode":"beautify"}: code

```
class C {
  static #m() {}
  static {
    C.#m();
  }
}
```

## prints {"mode":"minify"}: code

```
class C{static#m(){}static{C.#m()}}
```

## prints {"mode":"copy"}: code

```
class C { static #m() {} static { C.#m(); } }
```
