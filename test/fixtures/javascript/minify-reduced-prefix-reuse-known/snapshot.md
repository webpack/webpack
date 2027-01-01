## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] {[11,12] name[14,22] :[22,23] function[24,32] ([33,34] )[34,35] {[36,37] name[40,47] .[47,48] name[48,51] ([51,52] string[52,61|53,60]="convert" )[61,62] ;[62,63] return[66,72] string[73,81|74,80]="object" ;[81,82] }[84,85] }[86,87] ;[87,88] function[89,97] name[98,103] ([103,104] )[104,105] {[106,107] name[109,116] .[116,117] name[117,120] ([120,121] string[121,129|122,128]="prefix" )[129,130] ;[130,131] return[133,139] string[140,147|141,146]="known" ;[147,148] }[149,150] if[151,153] ([154,155] name[155,160] ([160,161] )[161,162] +/-[163,164] string[165,168|166,167]="!" )[168,169] name[170,177] .[177,178] name[178,181] ([181,182] string[182,188|183,187]="then" )[188,189] ;[189,190] name[191,198] .[198,199] name[199,202] ([202,203] name[203,207] )[207,208] ;[208,209] end=210
```

## parses: tree

```
Program[0,210] sourceType="module"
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
  body[1]: FunctionDeclaration[89,150]
    id: Identifier[98,103] name="value"
    body: BlockStatement[106,150]
      body[0]: ExpressionStatement[109,131]
        expression: CallExpression[109,130]
          callee: MemberExpression[109,120]
            object: Identifier[109,116] name="console"
            property: Identifier[117,120] name="log"
          arguments: Literal[121,129] value="prefix" raw="\"prefix\""
      body[1]: ReturnStatement[133,148]
        argument: Literal[140,147] value="known" raw="\"known\""
  body[2]: IfStatement[151,190]
    test: BinaryExpression[155,168] operator="+"
      left: CallExpression[155,162]
        callee: Identifier[155,160] name="value"
      right: Literal[165,168] value="!" raw="\"!\""
    consequent: ExpressionStatement[170,190]
      expression: CallExpression[170,189]
        callee: MemberExpression[170,181]
          object: Identifier[170,177] name="console"
          property: Identifier[178,181] name="log"
        arguments: Literal[182,188] value="then" raw="\"then\""
  body[3]: ExpressionStatement[191,209]
    expression: CallExpression[191,208]
      callee: MemberExpression[191,202]
        object: Identifier[191,198] name="console"
        property: Identifier[199,202] name="log"
      arguments: Identifier[203,207] name="tail"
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
  return "known";
}
if (value() + "!") console.log("then");
console.log(tail);
```

## prints {"mode":"minify"}: code

```
var tail={toString:function(){console.log("convert");return"object"}};function value(){console.log("prefix");return"known"}if(value()+"!")console.log("then");console.log(tail);
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe":false,"pure_getters":false,"pure_conversions":false},"mangle":false}: code

```
var tail={toString:function(){return console.log("convert"),"object"}};function value(){return console.log("prefix"),"known"}value()+"",console.log("then"),console.log(tail);
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe":false,"pure_getters":false,"pure_conversions":false},"mangle":true}: code

```
var tail={toString:function(){return console.log("convert"),"object"}};function value(){return console.log("prefix"),"known"}value()+"",console.log("then"),console.log(tail);
```

## prints {"mode":"minify","sourceType":"module","compress":{"unsafe":false,"pure_getters":false,"pure_conversions":false},"mangle":false}: code

```
console.log("prefix"),console.log("then"),console.log({toString:function(){return console.log("convert"),"object"}});
```

## prints {"mode":"minify","sourceType":"module","compress":{"unsafe":false,"pure_getters":false,"pure_conversions":false},"mangle":true}: code

```
console.log("prefix"),console.log("then"),console.log({toString:function(){return console.log("convert"),"object"}});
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
	return "known";
}
if (value() + "!") console.log("then");
console.log(tail);

```
