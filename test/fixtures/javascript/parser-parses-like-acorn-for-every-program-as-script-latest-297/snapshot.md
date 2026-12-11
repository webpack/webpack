## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] privateId[17,19|18,19]="a" ([19,20] )[20,21] {[22,23] }[23,24] name[25,31] name[32,33] ([33,34] )[34,35] {[36,37] name[38,39] .[39,40] privateId[40,42|41,42]="a" ([42,43] )[43,44] ;[44,45] }[46,47] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: ClassDeclaration[0,49]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,49]
      body[0]: MethodDefinition[10,24] static kind="method"
        key: PrivateIdentifier[17,19] name="a"
        value: FunctionExpression[19,24]
          body: BlockStatement[22,24]
      body[1]: MethodDefinition[25,47] static kind="method"
        key: Identifier[32,33] name="m"
        value: FunctionExpression[33,47]
          body: BlockStatement[36,47]
            body: ExpressionStatement[38,45]
              expression: CallExpression[38,44]
                callee: MemberExpression[38,42]
                  object: Identifier[38,39] name="A"
                  property: PrivateIdentifier[40,42] name="a"
```

## prints {"mode":"beautify"}: code

```
class A {
  static #a() {}
  static m() {
    A.#a();
  }
}
```

## prints {"mode":"minify"}: code

```
class A{static#a(){}static m(){A.#a()}}
```

## prints {"mode":"copy"}: code

```
class A { static #a() {} static m() { A.#a(); } }
```
