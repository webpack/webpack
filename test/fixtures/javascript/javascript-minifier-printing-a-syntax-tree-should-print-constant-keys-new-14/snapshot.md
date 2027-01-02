## tokenizes: tokens

```
export[0,6] class[7,12] name[13,14] {[14,15] privateId[15,17|16,17]="a" ([17,18] )[18,19] {[19,20] }[20,21] name[21,22] ([22,23] )[23,24] {[24,25] class[25,30] name[31,32] {[32,33] name[33,34] ([34,35] name[35,36] )[36,37] {[37,38] return[38,44] name[45,46] .[46,47] privateId[47,49|48,49]="a" }[49,50] }[50,51] return[51,57] name[58,59] }[59,60] }[60,61] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: ExportNamedDeclaration[0,61]
    declaration: ClassDeclaration[7,61]
      id: Identifier[13,14] name="C"
      body: ClassBody[14,61]
        body[0]: MethodDefinition[15,21] kind="method"
          key: PrivateIdentifier[15,17] name="a"
          value: FunctionExpression[17,21]
            body: BlockStatement[19,21]
        body[1]: MethodDefinition[21,60] kind="method"
          key: Identifier[21,22] name="m"
          value: FunctionExpression[22,60]
            body: BlockStatement[24,60]
              body[0]: ClassDeclaration[25,51]
                id: Identifier[31,32] name="D"
                body: ClassBody[32,51]
                  body: MethodDefinition[33,50] kind="method"
                    key: Identifier[33,34] name="f"
                    value: FunctionExpression[34,50]
                      params: Identifier[35,36] name="o"
                      body: BlockStatement[37,50]
                        body: ReturnStatement[38,49]
                          argument: MemberExpression[45,49]
                            object: Identifier[45,46] name="o"
                            property: PrivateIdentifier[47,49] name="a"
              body[1]: ReturnStatement[51,59]
                argument: Identifier[58,59] name="D"
```

## prints {"mode":"beautify"}: code

```
export class C {
  #a() {}
  m() {
    class D {
      f(o) {
        return o.#a;
      }
    }
    return D;
  }
}
```

## prints {"mode":"minify"}: code

```
export class C{#a(){}m(){class D{f(o){return o.#a}}return D}}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export class C{#r(){}m(){return class{f(r){return r.#r}}}}
```

## prints {"mode":"copy"}: code

```
export class C{#a(){}m(){class D{f(o){return o.#a}}return D}}
```
