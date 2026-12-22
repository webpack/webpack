## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,18] )[18,19] {[20,21] var[23,26] name[27,32] =[33,34] num[35,36] ;[36,37] name[39,45] :[45,46] for[47,50] ([51,52] var[52,55] name[56,57] =[58,59] num[60,61] ;[61,62] name[63,64] </>/<=/>=[65,66] name[67,72] ;[72,73] name[74,75] ++/--[75,77] )[77,78] name[79,84] _=[85,87] name[88,89] ;[89,90] name[92,97] ++/--[97,99] ;[99,100] comment[102,113|104,111|102,104]/* while[115,120] ([121,122] name[122,127] </>/<=/>=[128,129] name[130,135] )[135,136] name[137,142] ++/--[142,144] ;[144,145] return[147,153] name[154,159] ;[159,160] }[161,162] name[163,170] .[170,171] name[171,174] ([174,175] name[175,178] ([178,179] num[179,180] )[180,181] ,[181,182] name[183,186] ([186,187] num[187,188] )[188,189] )[189,190] ;[190,191] end=192
```

## parses: tree

```
Program[0,192] sourceType="module"
  body[0]: FunctionDeclaration[0,162]
    id: Identifier[9,12] name="run"
    params: Identifier[13,18] name="limit"
    body: BlockStatement[20,162]
      body[0]: VariableDeclaration[23,37] kind="var"
        declarations: VariableDeclarator[27,36]
          id: Identifier[27,32] name="total"
          init: Literal[35,36] value=0 raw="0"
      body[1]: LabeledStatement[39,90]
        label: Identifier[39,45] name="unused"
        body: ForStatement[47,90]
          init: VariableDeclaration[52,61] kind="var"
            declarations: VariableDeclarator[56,61]
              id: Identifier[56,57] name="i"
              init: Literal[60,61] value=0 raw="0"
          test: BinaryExpression[63,72] operator="<"
            left: Identifier[63,64] name="i"
            right: Identifier[67,72] name="limit"
          update: UpdateExpression[74,77] operator="++"
            argument: Identifier[74,75] name="i"
          body: ExpressionStatement[79,90]
            expression: AssignmentExpression[79,89] operator="+="
              left: Identifier[79,84] name="total"
              right: Identifier[88,89] name="i"
      body[2]: ExpressionStatement[92,100]
        expression: UpdateExpression[92,99] operator="++"
          argument: Identifier[92,97] name="total"
      body[3]: WhileStatement[115,145]
        test: BinaryExpression[122,135] operator="<"
          left: Identifier[122,127] name="total"
          right: Identifier[130,135] name="limit"
        body: ExpressionStatement[137,145]
          expression: UpdateExpression[137,144] operator="++"
            argument: Identifier[137,142] name="total"
      body[4]: ReturnStatement[147,160]
        argument: Identifier[154,159] name="total"
  body[1]: ExpressionStatement[163,191]
    expression: CallExpression[163,190]
      callee: MemberExpression[163,174]
        object: Identifier[163,170] name="console"
        property: Identifier[171,174] name="log"
      arguments[0]: CallExpression[175,181]
        callee: Identifier[175,178] name="run"
        arguments: Literal[179,180] value=4 raw="4"
      arguments[1]: CallExpression[183,189]
        callee: Identifier[183,186] name="run"
        arguments: Literal[187,188] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function run(limit) {
  var total = 0;
  unused: for (var i = 0; i < limit; i++) total += i;
  total++;
  while (total < limit) total++;
  return total;
}
console.log(run(4), run(1));
```

## prints {"mode":"minify"}: code

```
function run(limit){var total=0;unused:for(var i=0;i<limit;i++)total+=i;total++;while(total<limit)total++;return total}console.log(run(4),run(1));
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"script"}: code

```
function run(t){for(var i=0,l=0;l<t;l++)i+=l;i++;
/*! keep */
for(;i<t;)i++;return i}console.log(run(4),run(1));
```

## prints {"mode":"copy"}: code

```
function run(limit) {
	var total = 0;
	unused: for (var i = 0; i < limit; i++) total += i;
	total++;
	/*! keep */
	while (total < limit) total++;
	return total;
}
console.log(run(4), run(1));

```
