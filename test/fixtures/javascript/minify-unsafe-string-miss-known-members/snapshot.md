## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] string[12,16|13,15]="ab" .[16,17] name[17,23] ,[23,24] typeof[24,30] string[31,35|32,34]="ab" .[35,36] name[36,44] ,[44,45] typeof[45,51] string[52,56|53,55]="ab" .[56,57] name[57,68] ,[68,69] string[69,73|70,72]="ab" .[73,74] name[74,83] ==/!=/===/!==[83,86] name[86,92] .[92,93] name[93,102] ,[102,103] string[103,107|104,106]="ab" [[107,108] string[108,111|109,110]="0" ][111,112] )[112,113] end=114
```

## parses: tree

```
Program[0,114] sourceType="module"
  body: ExpressionStatement[0,113]
    expression: CallExpression[0,113]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: MemberExpression[12,23]
        object: Literal[12,16] value="ab" raw="\"ab\""
        property: Identifier[17,23] name="length"
      arguments[1]: UnaryExpression[24,44] prefix operator="typeof"
        argument: MemberExpression[31,44]
          object: Literal[31,35] value="ab" raw="\"ab\""
          property: Identifier[36,44] name="toString"
      arguments[2]: UnaryExpression[45,68] prefix operator="typeof"
        argument: MemberExpression[52,68]
          object: Literal[52,56] value="ab" raw="\"ab\""
          property: Identifier[57,68] name="constructor"
      arguments[3]: BinaryExpression[69,102] operator="==="
        left: MemberExpression[69,83]
          object: Literal[69,73] value="ab" raw="\"ab\""
          property: Identifier[74,83] name="__proto__"
        right: MemberExpression[86,102]
          object: Identifier[86,92] name="String"
          property: Identifier[93,102] name="prototype"
      arguments[4]: MemberExpression[103,112] computed
        object: Literal[103,107] value="ab" raw="\"ab\""
        property: Literal[108,111] value="0" raw="\"0\""
```

## prints {"mode":"beautify"}: code

```
console.log(
  "ab".length,
  typeof "ab".toString,
  typeof "ab".constructor,
  "ab".__proto__ === String.prototype,
  "ab"["0"]
);
```

## prints {"mode":"minify"}: code

```
console.log("ab".length,typeof"ab".toString,typeof"ab".constructor,"ab".__proto__===String.prototype,"ab"["0"]);
```

## prints {"mode":"minify","module":false,"ecma":2022,"mangle":false,"compress":{"defaults":false,"evaluate":true,"unsafe":true}}: code

```
console.log(2,typeof`ab`.toString,typeof`ab`.constructor,`ab`.__proto__===String.prototype,`a`);
```

## prints {"mode":"copy"}: code

```
console.log("ab".length,typeof "ab".toString,typeof "ab".constructor,"ab".__proto__===String.prototype,"ab"["0"])

```
