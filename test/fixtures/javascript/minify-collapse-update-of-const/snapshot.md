## tokenizes: tokens

```
function[0,8] name[9,18] ([18,19] )[19,20] {[21,22] const[24,29] name[30,35] =[36,37] num[38,39] ;[39,40] name[42,47] ++/--[47,49] ;[49,50] return[52,58] name[59,64] ;[64,65] }[66,67] function[68,76] name[77,80] ([80,81] name[81,86] )[86,87] {[88,89] const[91,96] name[97,102] =[103,104] name[105,110] *[111,112] num[113,114] ;[114,115] name[117,122] _=[123,125] num[126,127] ;[127,128] return[130,136] name[137,142] ;[142,143] }[144,145] try[146,149] {[150,151] name[153,160] .[160,161] name[161,164] ([164,165] name[165,174] ([174,175] )[175,176] )[176,177] ;[177,178] }[179,180] catch[181,186] ([187,188] name[188,193] )[193,194] {[195,196] name[198,205] .[205,206] name[206,209] ([209,210] name[210,215] .[215,216] name[216,220] )[220,221] ;[221,222] }[223,224] try[225,228] {[229,230] name[232,239] .[239,240] name[240,243] ([243,244] name[244,247] ([247,248] num[248,249] )[249,250] )[250,251] ;[251,252] }[253,254] catch[255,260] ([261,262] name[262,267] )[267,268] {[269,270] name[272,279] .[279,280] name[280,283] ([283,284] name[284,289] .[289,290] name[290,294] )[294,295] ;[295,296] }[297,298] end=299
```

## parses: tree

```
Program[0,299] sourceType="module"
  body[0]: FunctionDeclaration[0,67]
    id: Identifier[9,18] name="increment"
    body: BlockStatement[21,67]
      body[0]: VariableDeclaration[24,40] kind="const"
        declarations: VariableDeclarator[30,39]
          id: Identifier[30,35] name="count"
          init: Literal[38,39] value=1 raw="1"
      body[1]: ExpressionStatement[42,50]
        expression: UpdateExpression[42,49] operator="++"
          argument: Identifier[42,47] name="count"
      body[2]: ReturnStatement[52,65]
        argument: Identifier[59,64] name="count"
  body[1]: FunctionDeclaration[68,145]
    id: Identifier[77,80] name="add"
    params: Identifier[81,86] name="value"
    body: BlockStatement[88,145]
      body[0]: VariableDeclaration[91,115] kind="const"
        declarations: VariableDeclarator[97,114]
          id: Identifier[97,102] name="total"
          init: BinaryExpression[105,114] operator="*"
            left: Identifier[105,110] name="value"
            right: Literal[113,114] value=2 raw="2"
      body[1]: ExpressionStatement[117,128]
        expression: AssignmentExpression[117,127] operator="+="
          left: Identifier[117,122] name="total"
          right: Literal[126,127] value=2 raw="2"
      body[2]: ReturnStatement[130,143]
        argument: Identifier[137,142] name="total"
  body[2]: TryStatement[146,224]
    block: BlockStatement[150,180]
      body: ExpressionStatement[153,178]
        expression: CallExpression[153,177]
          callee: MemberExpression[153,164]
            object: Identifier[153,160] name="console"
            property: Identifier[161,164] name="log"
          arguments: CallExpression[165,176]
            callee: Identifier[165,174] name="increment"
    handler: CatchClause[181,224]
      param: Identifier[188,193] name="error"
      body: BlockStatement[195,224]
        body: ExpressionStatement[198,222]
          expression: CallExpression[198,221]
            callee: MemberExpression[198,209]
              object: Identifier[198,205] name="console"
              property: Identifier[206,209] name="log"
            arguments: MemberExpression[210,220]
              object: Identifier[210,215] name="error"
              property: Identifier[216,220] name="name"
  body[3]: TryStatement[225,298]
    block: BlockStatement[229,254]
      body: ExpressionStatement[232,252]
        expression: CallExpression[232,251]
          callee: MemberExpression[232,243]
            object: Identifier[232,239] name="console"
            property: Identifier[240,243] name="log"
          arguments: CallExpression[244,250]
            callee: Identifier[244,247] name="add"
            arguments: Literal[248,249] value=1 raw="1"
    handler: CatchClause[255,298]
      param: Identifier[262,267] name="error"
      body: BlockStatement[269,298]
        body: ExpressionStatement[272,296]
          expression: CallExpression[272,295]
            callee: MemberExpression[272,283]
              object: Identifier[272,279] name="console"
              property: Identifier[280,283] name="log"
            arguments: MemberExpression[284,294]
              object: Identifier[284,289] name="error"
              property: Identifier[290,294] name="name"
```

## prints {"mode":"beautify"}: code

```
function increment() {
  const count = 1;
  count++;
  return count;
}
function add(value) {
  const total = value * 2;
  total += 2;
  return total;
}
try {
  console.log(increment());
} catch (error) {
  console.log(error.name);
}
try {
  console.log(add(1));
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
function increment(){const count=1;count++;return count}function add(value){const total=value*2;total+=2;return total}try{console.log(increment())}catch(error){console.log(error.name)}try{console.log(add(1))}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function increment(){const count=1;return++count}function add(value){const total=value*2;return total+=2}try{console.log(increment())}catch(error){console.log(error.name)}try{console.log(add(1))}catch(error){console.log(error.name)}
```

## prints {"mode":"copy"}: code

```
function increment() {
	const count = 1;
	count++;
	return count;
}
function add(value) {
	const total = value * 2;
	total += 2;
	return total;
}
try {
	console.log(increment());
} catch (error) {
	console.log(error.name);
}
try {
	console.log(add(1));
} catch (error) {
	console.log(error.name);
}

```
