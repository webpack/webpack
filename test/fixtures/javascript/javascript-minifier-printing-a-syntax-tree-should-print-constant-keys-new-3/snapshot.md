## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] )[19,20] {[20,21] return[21,27] [[28,29] new[29,32] name[33,39] ([39,40] num[40,43]=10n )[43,44] ,[44,45] new[46,49] name[50,56] ([56,57] +/-[57,58] num[58,61]=10n )[61,62] ,[62,63] new[64,67] name[68,74] ([74,75] `[75,76] template[76,77] `[77,78] )[78,79] ,[79,80] new[81,84] name[85,91] ([91,92] )[92,93] ,[93,94] new[95,98] name[99,105] ([105,106] regexp[106,109|107,108]=/a/ )[109,110] ,[110,111] new[112,115] name[116,122] ([122,123] name[123,124] )[124,125] ][125,126] }[126,127] end=127
```

## parses: tree

```
Program[0,127] sourceType="module"
  body: ExportNamedDeclaration[0,127]
    declaration: FunctionDeclaration[7,127]
      id: Identifier[16,17] name="b"
      params: Identifier[18,19] name="r"
      body: BlockStatement[20,127]
        body: ReturnStatement[21,126]
          argument: ArrayExpression[28,126]
            elements[0]: NewExpression[29,44]
              callee: Identifier[33,39] name="RegExp"
              arguments: Literal[40,43] value=10n raw="10n"
            elements[1]: NewExpression[46,62]
              callee: Identifier[50,56] name="RegExp"
              arguments: UnaryExpression[57,61] prefix operator="-"
                argument: Literal[58,61] value=10n raw="10n"
            elements[2]: NewExpression[64,79]
              callee: Identifier[68,74] name="RegExp"
              arguments: TemplateLiteral[75,78]
                quasis: TemplateElement[76,77] value={"raw":"x","cooked":"x"} tail
            elements[3]: NewExpression[81,93]
              callee: Identifier[85,91] name="RegExp"
            elements[4]: NewExpression[95,110]
              callee: Identifier[99,105] name="RegExp"
              arguments: Literal[106,109] raw="/a/"
            elements[5]: NewExpression[112,125]
              callee: Identifier[116,122] name="RegExp"
              arguments: Identifier[123,124] name="r"
```

## prints {"mode":"beautify"}: code

```
export function b(r) {
  return [
    new RegExp(10n),
    new RegExp(-10n),
    new RegExp(`x`),
    new RegExp(),
    new RegExp(/a/),
    new RegExp(r)
  ];
}
```

## prints {"mode":"minify"}: code

```
export function b(r){return[new RegExp(10n),new RegExp(-10n),new RegExp(`x`),new RegExp,new RegExp(/a/),new RegExp(r)]}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function b(e){return[RegExp(10n),RegExp(-10n),RegExp("x"),RegExp(),new RegExp(/a/),new RegExp(e)]}
```

## prints {"mode":"copy"}: code

```
export function b(r){return [new RegExp(10n), new RegExp(-10n), new RegExp(`x`), new RegExp(), new RegExp(/a/), new RegExp(r)]}
```
