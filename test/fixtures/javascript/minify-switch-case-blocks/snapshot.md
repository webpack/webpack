## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] switch[26,32] ([33,34] name[34,39] )[39,40] {[41,42] default[45,52] :[52,53] {[54,55] name[59,66] .[66,67] name[67,70] ([70,71] string[71,80|72,79]="default" )[80,81] ;[81,82] break[86,91] ;[91,92] }[95,96] case[99,103] num[104,105] :[105,106] {[107,108] name[112,119] .[119,120] name[120,123] ([123,124] string[124,129|125,128]="one" )[129,130] ;[130,131] break[135,140] ;[140,141] }[144,145] }[147,148] }[149,150] this[151,155] .[155,156] name[156,162] =[163,164] name[165,171] ;[171,172] name[173,179] ([179,180] num[180,181] )[181,182] ;[182,183] name[184,190] ([190,191] num[191,192] )[192,193] ;[193,194] end=195
```

## parses: tree

```
Program[0,195] sourceType="module"
  body[0]: FunctionDeclaration[0,150]
    id: Identifier[9,15] name="choose"
    params: Identifier[16,21] name="value"
    body: BlockStatement[23,150]
      body: SwitchStatement[26,148]
        discriminant: Identifier[34,39] name="value"
        cases[0]: SwitchCase[45,96]
          consequent: BlockStatement[54,96]
            body[0]: ExpressionStatement[59,82]
              expression: CallExpression[59,81]
                callee: MemberExpression[59,70]
                  object: Identifier[59,66] name="console"
                  property: Identifier[67,70] name="log"
                arguments: Literal[71,80] value="default" raw="\"default\""
            body[1]: BreakStatement[86,92]
        cases[1]: SwitchCase[99,145]
          test: Literal[104,105] value=1 raw="1"
          consequent: BlockStatement[107,145]
            body[0]: ExpressionStatement[112,131]
              expression: CallExpression[112,130]
                callee: MemberExpression[112,123]
                  object: Identifier[112,119] name="console"
                  property: Identifier[120,123] name="log"
                arguments: Literal[124,129] value="one" raw="\"one\""
            body[1]: BreakStatement[135,141]
  body[1]: ExpressionStatement[151,172]
    expression: AssignmentExpression[151,171] operator="="
      left: MemberExpression[151,162]
        object: ThisExpression[151,155]
        property: Identifier[156,162] name="choose"
      right: Identifier[165,171] name="choose"
  body[2]: ExpressionStatement[173,183]
    expression: CallExpression[173,182]
      callee: Identifier[173,179] name="choose"
      arguments: Literal[180,181] value=0 raw="0"
  body[3]: ExpressionStatement[184,194]
    expression: CallExpression[184,193]
      callee: Identifier[184,190] name="choose"
      arguments: Literal[191,192] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function choose(value) {
  switch (value) {
    default:
    {
      console.log("default");
      break;
    }
    case 1:
    {
      console.log("one");
      break;
    }
  }
}
this.choose = choose;
choose(0);
choose(1);
```

## prints {"mode":"minify"}: code

```
function choose(value){switch(value){default:{console.log("default");break}case 1:{console.log("one");break}}}this.choose=choose;choose(0);choose(1);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function choose(value){value===1?console.log(`one`):console.log(`default`)}this.choose=choose,choose(0),choose(1);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
function choose(o){o===1?console.log(`one`):console.log(`default`)}this.choose=choose,choose(0),choose(1);
```

## prints {"mode":"copy"}: code

```
function choose(value) {
	switch (value) {
		default: {
			console.log("default");
			break;
		}
		case 1: {
			console.log("one");
			break;
		}
	}
}
this.choose = choose;
choose(0);
choose(1);

```
