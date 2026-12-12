## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[11,19] ([19,20] )[20,21] {[22,23] name[26,33] .[33,34] name[34,37] ([37,38] string[38,49|39,48]="converted" )[49,50] ;[50,51] return[54,60] string[61,64|62,63]="o" ;[64,65] }[67,68] }[69,70] ;[70,71] function[72,80] name[81,82] ([82,83] name[83,84] )[84,85] {[86,87] string[89,92|90,91]="a" +/-[93,94] name[95,96] ;[96,97] string[99,102|100,101]="a" +/-[103,104] string[105,108|106,107]="b" +/-[109,110] name[111,112] +/-[113,114] name[115,116] ;[116,117] name[119,120] +/-[121,122] string[123,126|124,125]="c" ;[126,127] string[129,132|130,131]="d" +/-[133,134] name[135,136] .[136,137] name[137,145] ([145,146] )[146,147] ;[147,148] }[149,150] name[151,152] ([152,153] name[153,154] )[154,155] ;[155,156] end=157
```

## parses: tree

```
Program[0,157] sourceType="module"
  body[0]: VariableDeclaration[0,71] kind="var"
    declarations: VariableDeclarator[4,70]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,70]
        properties: Property[11,68] method kind="init"
          key: Identifier[11,19] name="toString"
          value: FunctionExpression[19,68]
            body: BlockStatement[22,68]
              body[0]: ExpressionStatement[26,51]
                expression: CallExpression[26,50]
                  callee: MemberExpression[26,37]
                    object: Identifier[26,33] name="console"
                    property: Identifier[34,37] name="log"
                  arguments: Literal[38,49] value="converted" raw="\"converted\""
              body[1]: ReturnStatement[54,65]
                argument: Literal[61,64] value="o" raw="\"o\""
  body[1]: FunctionDeclaration[72,150]
    id: Identifier[81,82] name="f"
    params: Identifier[83,84] name="b"
    body: BlockStatement[86,150]
      body[0]: ExpressionStatement[89,97]
        expression: BinaryExpression[89,96] operator="+"
          left: Literal[89,92] value="a" raw="\"a\""
          right: Identifier[95,96] name="b"
      body[1]: ExpressionStatement[99,117]
        expression: BinaryExpression[99,116] operator="+"
          left: BinaryExpression[99,112] operator="+"
            left: BinaryExpression[99,108] operator="+"
              left: Literal[99,102] value="a" raw="\"a\""
              right: Literal[105,108] value="b" raw="\"b\""
            right: Identifier[111,112] name="b"
          right: Identifier[115,116] name="o"
      body[2]: ExpressionStatement[119,127]
        expression: BinaryExpression[119,126] operator="+"
          left: Identifier[119,120] name="o"
          right: Literal[123,126] value="c" raw="\"c\""
      body[3]: ExpressionStatement[129,148]
        expression: BinaryExpression[129,147] operator="+"
          left: Literal[129,132] value="d" raw="\"d\""
          right: CallExpression[135,147]
            callee: MemberExpression[135,145]
              object: Identifier[135,136] name="o"
              property: Identifier[137,145] name="toString"
  body[2]: ExpressionStatement[151,156]
    expression: CallExpression[151,155]
      callee: Identifier[151,152] name="f"
      arguments: Identifier[153,154] name="o"
```

## prints {"mode":"beautify"}: code

```
var o =
  {
    toString() {
      console.log("converted");
      return "o";
    }
  };
function f(b) {
  "a" + b;
  "a" + "b" + b + o;
  o + "c";
  "d" + o.toString();
}
f(o);
```

## prints {"mode":"minify"}: code

```
var o={toString(){console.log("converted");return"o"}};function f(b){"a"+b;"a"+"b"+b+o;o+"c";"d"+o.toString()}f(o);
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"ecma":2020,"mangle":false}: code

```
var o={toString:()=>(console.log(`converted`),`o`)};function f(b){``+b,``+b+o,o+`c`,``+o.toString()}f(o);
```

## prints {"mode":"copy"}: code

```
var o = {
	toString() {
		console.log("converted");
		return "o";
	}
};
function f(b) {
	"a" + b;
	"a" + "b" + b + o;
	o + "c";
	"d" + o.toString();
}
f(o);

```
