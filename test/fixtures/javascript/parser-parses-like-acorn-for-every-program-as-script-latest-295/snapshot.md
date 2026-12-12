## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="a" ;[12,13] name[14,20] name[21,22] ([22,23] )[23,24] {[25,26] class[27,32] name[33,34] {[35,36] name[37,38] ([38,39] )[39,40] {[41,42] this[43,47] .[47,48] privateId[48,50|49,50]="a" }[51,52] }[53,54] }[55,56] }[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: ClassDeclaration[0,58]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,58]
      body[0]: PropertyDefinition[10,13]
        key: PrivateIdentifier[10,12] name="a"
      body[1]: MethodDefinition[14,56] static kind="method"
        key: Identifier[21,22] name="m"
        value: FunctionExpression[22,56]
          body: BlockStatement[25,56]
            body: ClassDeclaration[27,54]
              id: Identifier[33,34] name="B"
              body: ClassBody[35,54]
                body: MethodDefinition[37,52] kind="method"
                  key: Identifier[37,38] name="n"
                  value: FunctionExpression[38,52]
                    body: BlockStatement[41,52]
                      body: ExpressionStatement[43,50]
                        expression: MemberExpression[43,50]
                          object: ThisExpression[43,47]
                          property: PrivateIdentifier[48,50] name="a"
```

## prints {"mode":"beautify"}: code

```
class A {
  #a;
  static m() {
    class B {
      n() {
        this.#a;
      }
    }
  }
}
```

## prints {"mode":"minify"}: code

```
class A{#a;static m(){class B{n(){this.#a}}}}
```

## prints {"mode":"copy"}: code

```
class A { #a; static m() { class B { n() { this.#a } } } }
```
