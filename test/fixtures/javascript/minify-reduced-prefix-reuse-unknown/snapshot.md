## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] {[11,12] name[14,22] :[22,23] function[24,32] ([33,34] )[34,35] {[36,37] name[40,47] .[47,48] name[48,51] ([51,52] string[52,61|53,60]="convert" )[61,62] ;[62,63] return[66,72] string[73,81|74,80]="object" ;[81,82] }[84,85] }[86,87] ;[87,88] function[89,97] name[98,103] ([103,104] )[104,105] {[106,107] name[109,116] .[116,117] name[117,120] ([120,121] string[121,129|122,128]="prefix" )[129,130] ;[130,131] return[133,139] name[140,144] ;[144,145] }[146,147] if[148,150] ([151,152] name[152,157] ([157,158] )[158,159] +/-[160,161] string[162,165|163,164]="!" )[165,166] name[167,174] .[174,175] name[175,178] ([178,179] string[179,185|180,184]="then" )[185,186] ;[186,187] name[188,195] .[195,196] name[196,199] ([199,200] name[200,204] )[204,205] ;[205,206] end=207
```

## parses: tree

```
Program[0,207] sourceType="module"
  body[0]: VariableDeclaration[0,88] kind="var"
    declarations: VariableDeclarator[4,87]
      id: Identifier[4,8] name="tail"
      init: ObjectExpression[11,87]
        properties: Property[14,85] kind="init"
          key: Identifier[14,22] name="toString"
          value: FunctionExpression[24,85]
            body: BlockStatement[36,85]
              body[0]: ExpressionStatement[40,63]
                expression: CallExpression[40,62]
                  callee: MemberExpression[40,51]
                    object: Identifier[40,47] name="console"
                    property: Identifier[48,51] name="log"
                  arguments: Literal[52,61] value="convert" raw="\"convert\""
              body[1]: ReturnStatement[66,82]
                argument: Literal[73,81] value="object" raw="\"object\""
  body[1]: FunctionDeclaration[89,147]
    id: Identifier[98,103] name="value"
    body: BlockStatement[106,147]
      body[0]: ExpressionStatement[109,131]
        expression: CallExpression[109,130]
          callee: MemberExpression[109,120]
            object: Identifier[109,116] name="console"
            property: Identifier[117,120] name="log"
          arguments: Literal[121,129] value="prefix" raw="\"prefix\""
      body[1]: ReturnStatement[133,145]
        argument: Identifier[140,144] name="tail"
  body[2]: IfStatement[148,187]
    test: BinaryExpression[152,165] operator="+"
      left: CallExpression[152,159]
        callee: Identifier[152,157] name="value"
      right: Literal[162,165] value="!" raw="\"!\""
    consequent: ExpressionStatement[167,187]
      expression: CallExpression[167,186]
        callee: MemberExpression[167,178]
          object: Identifier[167,174] name="console"
          property: Identifier[175,178] name="log"
        arguments: Literal[179,185] value="then" raw="\"then\""
  body[3]: ExpressionStatement[188,206]
    expression: CallExpression[188,205]
      callee: MemberExpression[188,199]
        object: Identifier[188,195] name="console"
        property: Identifier[196,199] name="log"
      arguments: Identifier[200,204] name="tail"
```

## prints {"mode":"beautify"}: code

```
var tail = {
  toString: function () {
    console.log("convert");
    return "object";
  },
};
function value() {
  console.log("prefix");
  return tail;
}
if (value() + "!") console.log("then");
console.log(tail);
```

## prints {"mode":"minify"}: code

```
var tail={toString:function(){console.log("convert");return"object"}};function value(){console.log("prefix");return tail}if(value()+"!")console.log("then");console.log(tail);
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe":false,"pure_getters":false,"pure_conversions":false},"mangle":false}: code

```
var tail={toString:function(){console.log("convert");return"object"}};function value(){return console.log("prefix"),tail}value()+"",console.log("then"),console.log(tail);
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe":false,"pure_getters":false,"pure_conversions":false},"mangle":true}: code

```
var tail={toString:function(){console.log("convert");return"object"}};function value(){return console.log("prefix"),tail}value()+"",console.log("then"),console.log(tail);
```

## prints {"mode":"minify","sourceType":"module","compress":{"unsafe":false,"pure_getters":false,"pure_conversions":false},"mangle":false}: code

```
var tail={toString:function(){console.log("convert");return"object"}};(console.log("prefix"),tail)+"",console.log("then"),console.log(tail);
```

## prints {"mode":"minify","sourceType":"module","compress":{"unsafe":false,"pure_getters":false,"pure_conversions":false},"mangle":true}: code

```
var o={toString:function(){console.log("convert");return"object"}};(console.log("prefix"),o)+"",console.log("then"),console.log(o);
```

## prints {"mode":"copy"}: code

```
var tail = {
	toString: function () {
		console.log("convert");
		return "object";
	}
};
function value() {
	console.log("prefix");
	return tail;
}
if (value() + "!") console.log("then");
console.log(tail);

```
