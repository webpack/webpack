## tokenizes: tokens

```
var[0,3] name[4,13] =[14,15] num[16,17] ;[17,18] var[19,22] name[23,29] =[30,31] {[32,33] name[35,42] :[42,43] function[44,52] ([53,54] )[54,55] {[56,57] name[60,69] ++/--[69,71] ;[71,72] return[75,81] num[82,83] ;[83,84] }[86,87] }[88,89] ;[89,90] function[91,99] name[100,103] ([103,104] name[104,105] )[105,106] {[107,108] void[110,114] ([115,116] ([116,117] name[117,118] |[119,120] name[121,127] )[127,128] *[129,130] num[131,132] ,[132,133] num[134,135] )[135,136] ;[136,137] }[138,139] name[140,143] ([143,144] num[144,145] )[145,146] ;[146,147] name[148,155] .[155,156] name[156,159] ([159,160] name[160,169] )[169,170] ;[170,171] end=172
```

## parses: tree

```
Program[0,172] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="var"
    declarations: VariableDeclarator[4,17]
      id: Identifier[4,13] name="converted"
      init: Literal[16,17] value=0 raw="0"
  body[1]: VariableDeclaration[19,90] kind="var"
    declarations: VariableDeclarator[23,89]
      id: Identifier[23,29] name="object"
      init: ObjectExpression[32,89]
        properties: Property[35,87] kind="init"
          key: Identifier[35,42] name="valueOf"
          value: FunctionExpression[44,87]
            body: BlockStatement[56,87]
              body[0]: ExpressionStatement[60,72]
                expression: UpdateExpression[60,71] operator="++"
                  argument: Identifier[60,69] name="converted"
              body[1]: ReturnStatement[75,84]
                argument: Literal[82,83] value=1 raw="1"
  body[2]: FunctionDeclaration[91,139]
    id: Identifier[100,103] name="run"
    params: Identifier[104,105] name="a"
    body: BlockStatement[107,139]
      body: ExpressionStatement[110,137]
        expression: UnaryExpression[110,136] prefix operator="void"
          argument: SequenceExpression[116,135]
            expressions[0]: BinaryExpression[116,132] operator="*"
              left: BinaryExpression[117,127] operator="|"
                left: Identifier[117,118] name="a"
                right: Identifier[121,127] name="object"
              right: Literal[131,132] value=0 raw="0"
            expressions[1]: Literal[134,135] value=0 raw="0"
  body[3]: ExpressionStatement[140,147]
    expression: CallExpression[140,146]
      callee: Identifier[140,143] name="run"
      arguments: Literal[144,145] value=2 raw="2"
  body[4]: ExpressionStatement[148,171]
    expression: CallExpression[148,170]
      callee: MemberExpression[148,159]
        object: Identifier[148,155] name="console"
        property: Identifier[156,159] name="log"
      arguments: Identifier[160,169] name="converted"
```

## prints {"mode":"beautify"}: code

```
var converted = 0;
var object =
  {
    valueOf: function() {
      converted++;
      return 1;
    }
  };
function run(a) {
  void ((a | object) * 0, 0);
}
run(2);
console.log(converted);
```

## prints {"mode":"minify"}: code

```
var converted=0;var object={valueOf:function(){converted++;return 1}};function run(a){void((a|object)*0,0)}run(2);console.log(converted);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var converted=0,object={valueOf:function(){return converted++,1}};function run(e){(e|object)*0}run(2),console.log(converted);
```

## prints {"mode":"copy"}: code

```
var converted = 0;
var object = {
	valueOf: function () {
		converted++;
		return 1;
	}
};
function run(a) {
	void ((a | object) * 0, 0);
}
run(2);
console.log(converted);

```
