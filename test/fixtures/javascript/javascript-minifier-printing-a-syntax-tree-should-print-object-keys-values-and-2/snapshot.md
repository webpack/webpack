## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,18] .[18,19] name[19,23] ([23,24] [[24,25] num[25,26] ,[26,27] num[27,28] ][28,29] )[29,30] .[30,31] name[31,35] ([35,36] )[36,37] ,[37,38] name[39,45] .[45,46] name[46,50] ([50,51] string[51,55|52,54]="ab" )[55,56] .[56,57] name[57,61] ([61,62] )[62,63] ,[63,64] name[65,71] .[71,72] name[72,76] ([76,77] num[77,78] )[78,79] .[79,80] name[80,86] )[86,87] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body: ExpressionStatement[0,87]
    expression: CallExpression[0,87]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: CallExpression[12,37]
        callee: MemberExpression[12,35]
          object: CallExpression[12,30]
            callee: MemberExpression[12,23]
              object: Identifier[12,18] name="Object"
              property: Identifier[19,23] name="keys"
            arguments: ArrayExpression[24,29]
              elements[0]: Literal[25,26] value=1 raw="1"
              elements[1]: Literal[27,28] value=2 raw="2"
          property: Identifier[31,35] name="join"
      arguments[1]: CallExpression[39,63]
        callee: MemberExpression[39,61]
          object: CallExpression[39,56]
            callee: MemberExpression[39,50]
              object: Identifier[39,45] name="Object"
              property: Identifier[46,50] name="keys"
            arguments: Literal[51,55] value="ab" raw="'ab'"
          property: Identifier[57,61] name="join"
      arguments[2]: MemberExpression[65,86]
        object: CallExpression[65,79]
          callee: MemberExpression[65,76]
            object: Identifier[65,71] name="Object"
            property: Identifier[72,76] name="keys"
          arguments: Literal[77,78] value=5 raw="5"
        property: Identifier[80,86] name="length"
```

## prints {"mode":"beautify"}: code

```
console.log(
  Object.keys([1, 2]).join(),
  Object.keys("ab").join(),
  Object.keys(5).length
);
```

## prints {"mode":"minify"}: code

```
console.log(Object.keys([1,2]).join(),Object.keys("ab").join(),Object.keys(5).length);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log("0,1","0,1",Object.keys(5).length);
```

## prints {"mode":"copy"}: code

```
console.log(Object.keys([1,2]).join(), Object.keys('ab').join(), Object.keys(5).length)
```
