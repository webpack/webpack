## tokenizes: tokens

```
name[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,28] ([28,29] )[29,30] {[31,32] name[34,41] .[41,42] name[42,45] ([45,46] ++/--[46,48] name[48,53] )[53,54] ;[54,55] return[57,63] name[64,69] %[70,71] num[72,73] ;[73,74] }[75,76] name[77,80] name[81,89] ;[89,90] for[91,94] ([95,96] name[96,99] name[100,101] =[102,103] num[104,105] ;[105,106] name[107,108] </>/<=/>=[109,110] num[111,112] ;[112,113] name[114,115] ++/--[115,117] )[117,118] {[119,120] const[122,127] name[128,134] =[135,136] name[137,141] ([141,142] )[142,143] ?[144,145] function[146,154] ([155,156] )[156,157] {[158,159] }[159,160] :[161,162] function[163,171] ([172,173] )[173,174] {[175,176] }[176,177] ;[177,178] name[180,187] .[187,188] name[188,191] ([191,192] name[192,200] ==/!=/===/!==[201,204] name[205,211] ,[211,212] name[213,219] .[219,220] name[220,224] )[224,225] ;[225,226] name[228,236] =[237,238] name[239,245] ;[245,246] }[247,248] end=249
```

## parses: tree

```
Program[0,249] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="calls"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,76]
    id: Identifier[24,28] name="test"
    body: BlockStatement[31,76]
      body[0]: ExpressionStatement[34,55]
        expression: CallExpression[34,54]
          callee: MemberExpression[34,45]
            object: Identifier[34,41] name="console"
            property: Identifier[42,45] name="log"
          arguments: UpdateExpression[46,53] prefix operator="++"
            argument: Identifier[48,53] name="calls"
      body[1]: ReturnStatement[57,74]
        argument: BinaryExpression[64,73] operator="%"
          left: Identifier[64,69] name="calls"
          right: Literal[72,73] value=2 raw="2"
  body[2]: VariableDeclaration[77,90] kind="let"
    declarations: VariableDeclarator[81,89]
      id: Identifier[81,89] name="previous"
  body[3]: ForStatement[91,248]
    init: VariableDeclaration[96,105] kind="let"
      declarations: VariableDeclarator[100,105]
        id: Identifier[100,101] name="i"
        init: Literal[104,105] value=0 raw="0"
    test: BinaryExpression[107,112] operator="<"
      left: Identifier[107,108] name="i"
      right: Literal[111,112] value=2 raw="2"
    update: UpdateExpression[114,117] operator="++"
      argument: Identifier[114,115] name="i"
    body: BlockStatement[119,248]
      body[0]: VariableDeclaration[122,178] kind="const"
        declarations: VariableDeclarator[128,177]
          id: Identifier[128,134] name="chosen"
          init: ConditionalExpression[137,177]
            test: CallExpression[137,143]
              callee: Identifier[137,141] name="test"
            consequent: FunctionExpression[146,160]
              body: BlockStatement[158,160]
            alternate: FunctionExpression[163,177]
              body: BlockStatement[175,177]
      body[1]: ExpressionStatement[180,226]
        expression: CallExpression[180,225]
          callee: MemberExpression[180,191]
            object: Identifier[180,187] name="console"
            property: Identifier[188,191] name="log"
          arguments[0]: BinaryExpression[192,211] operator="==="
            left: Identifier[192,200] name="previous"
            right: Identifier[205,211] name="chosen"
          arguments[1]: MemberExpression[213,224]
            object: Identifier[213,219] name="chosen"
            property: Identifier[220,224] name="name"
      body[2]: ExpressionStatement[228,246]
        expression: AssignmentExpression[228,245] operator="="
          left: Identifier[228,236] name="previous"
          right: Identifier[239,245] name="chosen"
```

## prints {"mode":"beautify"}: code

```
let calls = 0;
function test() {
  console.log(++calls);
  return calls % 2;
}
let previous;
for (let i = 0; i < 2; i++) {
  const chosen = test() ? function () {} : function () {};
  console.log(previous === chosen, chosen.name);
  previous = chosen;
}
```

## prints {"mode":"minify"}: code

```
let calls=0;function test(){console.log(++calls);return calls%2}let previous;for(let i=0;i<2;i++){const chosen=test()?function(){}:function(){};console.log(previous===chosen,chosen.name);previous=chosen}
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
let calls=0;function test(){return console.log(++calls),calls%2}let previous;for(let i=0;i<2;i++){let chosen=(test(),function(){});console.log(previous===chosen,chosen.name),previous=chosen}
```

## prints {"mode":"copy"}: code

```
let calls = 0;
function test() {
	console.log(++calls);
	return calls % 2;
}
let previous;
for (let i = 0; i < 2; i++) {
	const chosen = test() ? function () {} : function () {};
	console.log(previous === chosen, chosen.name);
	previous = chosen;
}

```
