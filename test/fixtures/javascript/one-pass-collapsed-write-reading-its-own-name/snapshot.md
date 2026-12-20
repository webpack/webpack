## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] )[17,18] {[19,20] var[22,25] name[26,31] =[32,33] num[34,36] ,[36,37] name[40,45] =[46,47] num[48,49] ;[49,50] name[52,57] =[58,59] name[60,65] +/-[66,67] num[68,69] ;[69,70] name[72,77] =[78,79] num[80,81] ;[81,82] name[84,91] .[91,92] name[92,95] ([95,96] name[96,101] ,[101,102] name[103,108] )[108,109] ;[109,110] }[111,112] name[113,120] ([120,121] )[121,122] ;[122,123] end=124
```

## parses: tree

```
Program[0,124] sourceType="module"
  body[0]: FunctionDeclaration[0,112]
    id: Identifier[9,16] name="counted"
    body: BlockStatement[19,112]
      body[0]: VariableDeclaration[22,50] kind="var"
        declarations[0]: VariableDeclarator[26,36]
          id: Identifier[26,31] name="other"
          init: Literal[34,36] value=10 raw="10"
        declarations[1]: VariableDeclarator[40,49]
          id: Identifier[40,45] name="count"
          init: Literal[48,49] value=0 raw="0"
      body[1]: ExpressionStatement[52,70]
        expression: AssignmentExpression[52,69] operator="="
          left: Identifier[52,57] name="count"
          right: BinaryExpression[60,69] operator="+"
            left: Identifier[60,65] name="count"
            right: Literal[68,69] value=1 raw="1"
      body[2]: ExpressionStatement[72,82]
        expression: AssignmentExpression[72,81] operator="="
          left: Identifier[72,77] name="other"
          right: Literal[80,81] value=5 raw="5"
      body[3]: ExpressionStatement[84,110]
        expression: CallExpression[84,109]
          callee: MemberExpression[84,95]
            object: Identifier[84,91] name="console"
            property: Identifier[92,95] name="log"
          arguments[0]: Identifier[96,101] name="count"
          arguments[1]: Identifier[103,108] name="other"
  body[1]: ExpressionStatement[113,123]
    expression: CallExpression[113,122]
      callee: Identifier[113,120] name="counted"
```

## prints {"mode":"beautify"}: code

```
function counted() {
  var other = 10, count = 0;
  count = count + 1;
  other = 5;
  console.log(count, other);
}
counted();
```

## prints {"mode":"minify"}: code

```
function counted(){var other=10,count=0;count=count+1;other=5;console.log(count,other)}counted();
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function counted(){var t=0;console.log(t+=1,5)}counted();
```

## prints {"mode":"copy"}: code

```
function counted() {
	var other = 10,
		count = 0;
	count = count + 1;
	other = 5;
	console.log(count, other);
}
counted();

```
