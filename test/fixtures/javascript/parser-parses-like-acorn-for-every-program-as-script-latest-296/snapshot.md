## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="a" ;[12,13] name[14,20] name[21,22] ([22,23] )[23,24] {[25,26] class[27,32] name[33,34] {[35,36] privateId[37,39|38,39]="a" ;[39,40] name[41,42] ([42,43] )[43,44] {[45,46] this[47,51] .[51,52] privateId[52,54|53,54]="a" }[55,56] }[57,58] }[59,60] }[61,62] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: ClassDeclaration[0,62]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,62]
      body[0]: PropertyDefinition[10,13]
        key: PrivateIdentifier[10,12] name="a"
      body[1]: MethodDefinition[14,60] static kind="method"
        key: Identifier[21,22] name="m"
        value: FunctionExpression[22,60]
          body: BlockStatement[25,60]
            body: ClassDeclaration[27,58]
              id: Identifier[33,34] name="B"
              body: ClassBody[35,58]
                body[0]: PropertyDefinition[37,40]
                  key: PrivateIdentifier[37,39] name="a"
                body[1]: MethodDefinition[41,56] kind="method"
                  key: Identifier[41,42] name="n"
                  value: FunctionExpression[42,56]
                    body: BlockStatement[45,56]
                      body: ExpressionStatement[47,54]
                        expression: MemberExpression[47,54]
                          object: ThisExpression[47,51]
                          property: PrivateIdentifier[52,54] name="a"
```

## prints {"mode":"beautify"}: code

```
class A {
  #a;
  static m() {
    class B {
      #a;
      n() {
        this.#a;
      }
    }
  }
}
```

## prints {"mode":"minify"}: code

```
class A{#a;static m(){class B{#a;n(){this.#a}}}}
```

## prints {"mode":"copy"}: code

```
class A { #a; static m() { class B { #a; n() { this.#a } } } }
```
