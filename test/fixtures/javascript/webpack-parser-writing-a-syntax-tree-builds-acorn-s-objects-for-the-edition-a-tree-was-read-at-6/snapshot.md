## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] name[12,13] name[14,18] string[19,22|20,21]="b" ;[22,23] name[24,25] ?.[25,27] name[27,28] ([28,29] )[29,30] ;[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: ExportAllDeclaration[0,23]
    exported: Identifier[12,13] name="a"
    source: Literal[19,22] value="b" raw="\"b\""
  body[1]: ExpressionStatement[24,31]
    expression: ChainExpression[24,30]
      expression: CallExpression[24,30]
        callee: MemberExpression[24,28] optional
          object: Identifier[24,25] name="a"
          property: Identifier[27,28] name="b"
```

## prints {"mode":"beautify"}: code

```
export * as a from "b";
a?.b();
```

## prints {"mode":"minify"}: code

```
export*as a from"b";a?.b();
```

## prints {"mode":"copy"}: code

```
export * as a from "b"; a?.b();

```
