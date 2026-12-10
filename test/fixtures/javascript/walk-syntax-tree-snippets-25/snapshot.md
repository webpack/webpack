## tokenizes: tokens

```
name[0,2] ([2,3] string[3,8|4,7]="abc" .[8,9] name[9,15] ([15,16] ...[16,19] [[19,20] num[20,21] ][21,22] )[22,23] ,[23,24] string[25,30|26,29]="abc" .[30,31] name[31,37] ([37,38] num[38,39] ,[39,40] ...[41,44] [[44,45] num[45,46] ][46,47] )[47,48] ,[48,49] string[50,55|51,54]="abc" .[55,56] name[56,61] ([61,62] ...[62,65] [[65,66] num[66,67] ][67,68] )[68,69] )[69,70] ;[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: ExpressionStatement[0,71]
    expression: CallExpression[0,70]
      callee: Identifier[0,2] name="fn"
      arguments[0]: CallExpression[3,23]
        callee: MemberExpression[3,15]
          object: Literal[3,8] value="abc" raw="\"abc\""
          property: Identifier[9,15] name="substr"
        arguments: SpreadElement[16,22]
          argument: ArrayExpression[19,22]
            elements: Literal[20,21] value=1 raw="1"
      arguments[1]: CallExpression[25,48]
        callee: MemberExpression[25,37]
          object: Literal[25,30] value="abc" raw="\"abc\""
          property: Identifier[31,37] name="substr"
        arguments[0]: Literal[38,39] value=1 raw="1"
        arguments[1]: SpreadElement[41,47]
          argument: ArrayExpression[44,47]
            elements: Literal[45,46] value=1 raw="1"
      arguments[2]: CallExpression[50,69]
        callee: MemberExpression[50,61]
          object: Literal[50,55] value="abc" raw="\"abc\""
          property: Identifier[56,61] name="slice"
        arguments: SpreadElement[62,68]
          argument: ArrayExpression[65,68]
            elements: Literal[66,67] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
fn("abc".substr(...[ 1 ]), "abc".substr(1, ...[ 1 ]), "abc".slice(...[ 1 ]));
```

## prints {"mode":"minify"}: code

```
fn("abc".substr(...[1]),"abc".substr(1,...[1]),"abc".slice(...[1]));
```
