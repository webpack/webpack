## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] name[10,13] )[13,14] {[14,15] name[15,19] ([19,20] string[20,22|21,21]="" )[22,23] ;[23,24] name[24,31] .[31,32] name[32,35] ([35,36] num[36,37] *[37,38] string[38,41|39,40]="a" ,[41,42] name[42,45] )[45,46] }[46,47] )[47,48] ([48,49] num[49,50] )[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: ExpressionStatement[0,51]
    expression: CallExpression[0,51]
      callee: FunctionExpression[1,47]
        params: Identifier[10,13] name="NaN"
        body: BlockStatement[14,47]
          body[0]: ExpressionStatement[15,24]
            expression: CallExpression[15,23]
              callee: Identifier[15,19] name="eval"
              arguments: Literal[20,22] raw="\"\""
          body[1]: ExpressionStatement[24,46]
            expression: CallExpression[24,46]
              callee: MemberExpression[24,35]
                object: Identifier[24,31] name="console"
                property: Identifier[32,35] name="log"
              arguments[0]: BinaryExpression[36,41] operator="*"
                left: Literal[36,37] value=1 raw="1"
                right: Literal[38,41] value="a" raw="\"a\""
              arguments[1]: Identifier[42,45] name="NaN"
      arguments: Literal[49,50] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
(
  function (NaN) {
    eval("");
    console.log(1 * "a", NaN);
  }
)(5);
```

## prints {"mode":"minify"}: code

```
(function(NaN){eval("");console.log(1*"a",NaN)})(5);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(NaN){eval(""),console.log(0/0,NaN)}(5);
```

## prints {"mode":"copy"}: code

```
(function(NaN){eval("");console.log(1*"a",NaN)})(5)
```
