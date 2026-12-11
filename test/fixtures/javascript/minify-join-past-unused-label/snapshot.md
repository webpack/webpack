## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,22] )[22,23] {[24,25] var[27,30] name[31,36] =[37,38] num[39,40] ;[40,41] name[43,48] :[48,49] for[50,53] ([54,55] ;[55,56] name[57,62] </>/<=/>=[63,64] name[65,70] ;[70,71] name[72,77] ++/--[77,79] )[79,80] name[81,88] .[88,89] name[89,92] ([92,93] name[93,98] )[98,99] ;[99,100] }[101,102] name[103,110] ([110,111] num[111,112] )[112,113] ;[113,114] end=115
```

## parses: tree

```
Program[0,115] sourceType="module"
  body[0]: FunctionDeclaration[0,102]
    id: Identifier[9,16] name="countTo"
    params: Identifier[17,22] name="limit"
    body: BlockStatement[24,102]
      body[0]: VariableDeclaration[27,41] kind="var"
        declarations: VariableDeclarator[31,40]
          id: Identifier[31,36] name="index"
          init: Literal[39,40] value=0 raw="0"
      body[1]: LabeledStatement[43,100]
        label: Identifier[43,48] name="outer"
        body: ForStatement[50,100]
          test: BinaryExpression[57,70] operator="<"
            left: Identifier[57,62] name="index"
            right: Identifier[65,70] name="limit"
          update: UpdateExpression[72,79] operator="++"
            argument: Identifier[72,77] name="index"
          body: ExpressionStatement[81,100]
            expression: CallExpression[81,99]
              callee: MemberExpression[81,92]
                object: Identifier[81,88] name="console"
                property: Identifier[89,92] name="log"
              arguments: Identifier[93,98] name="index"
  body[1]: ExpressionStatement[103,114]
    expression: CallExpression[103,113]
      callee: Identifier[103,110] name="countTo"
      arguments: Literal[111,112] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function countTo(limit) {
  var index = 0;
  outer: for (;index < limit; index++) console.log(index);
}
countTo(3);
```

## prints {"mode":"minify"}: code

```
function countTo(limit){var index=0;outer:for(;index<limit;index++)console.log(index)}countTo(3);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function countTo(limit){for(var index=0;index<limit;index++)console.log(index)}countTo(3);
```

## prints {"mode":"copy"}: code

```
function countTo(limit) {
	var index = 0;
	outer: for (; index < limit; index++) console.log(index);
}
countTo(3);

```
