## tokenizes: tokens

```
export[0,6] class[7,12] name[13,14] {[15,16] name[17,18] ([18,19] )[19,20] {[21,22] return[23,29] import[30,36] ([36,37] string[37,42|38,41]="./a" )[42,43] ;[43,44] }[45,46] }[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ExportNamedDeclaration[0,48]
    declaration: ClassDeclaration[7,48]
      id: Identifier[13,14] name="A"
      body: ClassBody[15,48]
        body: MethodDefinition[17,46] kind="method"
          key: Identifier[17,18] name="m"
          value: FunctionExpression[18,46]
            body: BlockStatement[21,46]
              body: ReturnStatement[23,44]
                argument: ImportExpression[30,43]
                  source: Literal[37,42] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
export class A {
  m() {
    return import("./a");
  }
}
```

## prints {"mode":"minify"}: code

```
export class A{m(){return import("./a")}}
```

## prints {"mode":"copy"}: code

```
export class A { m() { return import("./a"); } }
```
