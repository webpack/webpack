## tokenizes: tokens

```
export[0,6] class[7,12] name[13,14] {[14,15] privateId[15,17|16,17]="a" ([17,18] )[18,19] {[19,20] return[20,26] num[27,28] }[28,29] name[29,30] ([30,31] )[31,32] {[32,33] return[33,39] name[40,44] ([44,45] string[45,56|46,55]="this.#a()" )[56,57] }[57,58] }[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: ExportNamedDeclaration[0,59]
    declaration: ClassDeclaration[7,59]
      id: Identifier[13,14] name="C"
      body: ClassBody[14,59]
        body[0]: MethodDefinition[15,29] kind="method"
          key: PrivateIdentifier[15,17] name="a"
          value: FunctionExpression[17,29]
            body: BlockStatement[19,29]
              body: ReturnStatement[20,28]
                argument: Literal[27,28] value=1 raw="1"
        body[1]: MethodDefinition[29,58] kind="method"
          key: Identifier[29,30] name="m"
          value: FunctionExpression[30,58]
            body: BlockStatement[32,58]
              body: ReturnStatement[33,57]
                argument: CallExpression[40,57]
                  callee: Identifier[40,44] name="eval"
                  arguments: Literal[45,56] value="this.#a()" raw="\"this.#a()\""
```

## prints {"mode":"beautify"}: code

```
export class C {
  #a() {
    return 1;
  }
  m() {
    return eval("this.#a()");
  }
}
```

## prints {"mode":"minify"}: code

```
export class C{#a(){return 1}m(){return eval("this.#a()")}}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export class C{#a(){return 1}m(){return eval("this.#a()")}}
```

## prints {"mode":"copy"}: code

```
export class C{#a(){return 1}m(){return eval("this.#a()")}}
```
