## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] {[10,11] name[12,15] :[15,16] num[17,18] }[19,20] ;[20,21] name[22,29] .[29,30] name[30,33] ([33,34] name[34,37] [[37,38] num[38,39] /[40,41] num[42,43] ][43,44] ,[44,45] ([46,47] function[47,55] name[56,59] ([59,60] )[60,61] {[62,63] return[65,71] num[72,73] /[74,75] num[76,77] ;[77,78] }[79,80] )[80,81] ([81,82] )[82,83] )[83,84] ;[84,85] try[86,89] {[90,91] throw[93,98] num[99,100] ;[100,101] }[102,103] catch[104,109] ([110,111] name[111,114] )[114,115] {[116,117] name[119,126] .[126,127] name[127,130] ([130,131] num[131,132] /[133,134] num[135,136] ,[136,137] name[138,141] [[141,142] num[142,143] /[144,145] num[146,147] ][147,148] ,[148,149] name[150,153] )[153,154] ;[154,155] }[156,157] end=158
```

## parses: tree

```
Program[0,158] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="var"
    declarations: VariableDeclarator[4,20]
      id: Identifier[4,7] name="obj"
      init: ObjectExpression[10,20]
        properties: Property[12,18] kind="init"
          key: Identifier[12,15] name="NaN"
          value: Literal[17,18] value=1 raw="1"
  body[1]: ExpressionStatement[22,85]
    expression: CallExpression[22,84]
      callee: MemberExpression[22,33]
        object: Identifier[22,29] name="console"
        property: Identifier[30,33] name="log"
      arguments[0]: MemberExpression[34,44] computed
        object: Identifier[34,37] name="obj"
        property: BinaryExpression[38,43] operator="/"
          left: Literal[38,39] value=0 raw="0"
          right: Literal[42,43] value=0 raw="0"
      arguments[1]: CallExpression[46,83]
        callee: FunctionExpression[47,80]
          id: Identifier[56,59] name="NaN"
          body: BlockStatement[62,80]
            body: ReturnStatement[65,78]
              argument: BinaryExpression[72,77] operator="/"
                left: Literal[72,73] value=0 raw="0"
                right: Literal[76,77] value=0 raw="0"
  body[2]: TryStatement[86,157]
    block: BlockStatement[90,103]
      body: ThrowStatement[93,101]
        argument: Literal[99,100] value=7 raw="7"
    handler: CatchClause[104,157]
      param: Identifier[111,114] name="NaN"
      body: BlockStatement[116,157]
        body: ExpressionStatement[119,155]
          expression: CallExpression[119,154]
            callee: MemberExpression[119,130]
              object: Identifier[119,126] name="console"
              property: Identifier[127,130] name="log"
            arguments[0]: BinaryExpression[131,136] operator="/"
              left: Literal[131,132] value=0 raw="0"
              right: Literal[135,136] value=0 raw="0"
            arguments[1]: MemberExpression[138,148] computed
              object: Identifier[138,141] name="obj"
              property: BinaryExpression[142,147] operator="/"
                left: Literal[142,143] value=0 raw="0"
                right: Literal[146,147] value=0 raw="0"
            arguments[2]: Identifier[150,153] name="NaN"
```

## prints {"mode":"beautify"}: code

```
var obj = { NaN: 1 };
console.log(
  obj[0 / 0],
  function NaN() {
    return 0 / 0;
  }()
);
try {
  throw 7;
} catch (NaN) {
  console.log(0 / 0, obj[0 / 0], NaN);
}
```

## prints {"mode":"minify"}: code

```
var obj={NaN:1};console.log(obj[0/0],function NaN(){return 0/0}());try{throw 7}catch(NaN){console.log(0/0,obj[0/0],NaN)}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var obj={NaN:1};console.log(obj[0/0],0/0);try{throw 7}catch(NaN){console.log(0/0,obj[0/0],NaN)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var obj={NaN:1};console.log(obj[0/0],0/0);try{throw 7}catch(NaN){console.log(0/0,obj[0/0],NaN)}
```

## prints {"mode":"copy"}: code

```
var obj = { NaN: 1 };
console.log(obj[0 / 0], (function NaN() {
	return 0 / 0;
})());
try {
	throw 7;
} catch (NaN) {
	console.log(0 / 0, obj[0 / 0], NaN);
}

```
