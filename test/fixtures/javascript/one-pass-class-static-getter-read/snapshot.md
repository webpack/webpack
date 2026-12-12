## tokenizes: tokens

```
comment[0,75|2,75|0,2]// ([76,77] class[77,82] {[83,84] name[86,92] name[93,96] name[97,101] ([101,102] )[102,103] {[104,105] name[108,115] .[115,116] name[116,119] ([119,120] string[120,125|121,124]="own" )[125,126] ;[126,127] return[130,136] num[137,138] ;[138,139] }[141,142] }[143,144] )[144,145] .[145,146] name[146,150] ;[150,151] class[152,157] name[158,162] {[163,164] name[166,172] name[173,176] name[177,181] ([181,182] )[182,183] {[184,185] name[188,195] .[195,196] name[196,199] ([199,200] string[200,211|201,210]="inherited" )[211,212] ;[212,213] return[216,222] num[223,224] ;[224,225] }[227,228] }[229,230] ([231,232] class[232,237] extends[238,245] name[246,250] {[251,252] }[252,253] )[253,254] .[254,255] name[255,259] ;[259,260] comment[261,318|263,318|261,263]// ([319,320] class[320,325] {[326,327] name[329,335] name[336,340] ([340,341] )[341,342] {[343,344] }[344,345] }[346,347] )[347,348] .[348,349] name[349,353] ;[353,354] ([355,356] class[356,361] {[362,363] name[365,371] name[372,375] name[376,380] ([380,381] name[381,386] )[386,387] {[388,389] }[389,390] }[391,392] )[392,393] .[393,394] name[394,398] ;[398,399] name[400,407] .[407,408] name[408,411] ([411,412] string[412,418|413,417]="done" )[418,419] ;[419,420] end=421
```

## parses: tree

```
Program[0,421] sourceType="module"
  body[0]: ExpressionStatement[76,151]
    expression: MemberExpression[76,150]
      object: ClassExpression[77,144]
        body: ClassBody[83,144]
          body: MethodDefinition[86,142] static kind="get"
            key: Identifier[97,101] name="seen"
            value: FunctionExpression[101,142]
              body: BlockStatement[104,142]
                body[0]: ExpressionStatement[108,127]
                  expression: CallExpression[108,126]
                    callee: MemberExpression[108,119]
                      object: Identifier[108,115] name="console"
                      property: Identifier[116,119] name="log"
                    arguments: Literal[120,125] value="own" raw="\"own\""
                body[1]: ReturnStatement[130,139]
                  argument: Literal[137,138] value=1 raw="1"
      property: Identifier[146,150] name="seen"
  body[1]: ClassDeclaration[152,230]
    id: Identifier[158,162] name="Base"
    body: ClassBody[163,230]
      body: MethodDefinition[166,228] static kind="get"
        key: Identifier[177,181] name="seen"
        value: FunctionExpression[181,228]
          body: BlockStatement[184,228]
            body[0]: ExpressionStatement[188,213]
              expression: CallExpression[188,212]
                callee: MemberExpression[188,199]
                  object: Identifier[188,195] name="console"
                  property: Identifier[196,199] name="log"
                arguments: Literal[200,211] value="inherited" raw="\"inherited\""
            body[1]: ReturnStatement[216,225]
              argument: Literal[223,224] value=2 raw="2"
  body[2]: ExpressionStatement[231,260]
    expression: MemberExpression[231,259]
      object: ClassExpression[232,253]
        superClass: Identifier[246,250] name="Base"
        body: ClassBody[251,253]
      property: Identifier[255,259] name="seen"
  body[3]: ExpressionStatement[319,354]
    expression: MemberExpression[319,353]
      object: ClassExpression[320,347]
        body: ClassBody[326,347]
          body: MethodDefinition[329,345] static kind="method"
            key: Identifier[336,340] name="seen"
            value: FunctionExpression[340,345]
              body: BlockStatement[343,345]
      property: Identifier[349,353] name="seen"
  body[4]: ExpressionStatement[355,399]
    expression: MemberExpression[355,398]
      object: ClassExpression[356,392]
        body: ClassBody[362,392]
          body: MethodDefinition[365,390] static kind="set"
            key: Identifier[376,380] name="seen"
            value: FunctionExpression[380,390]
              params: Identifier[381,386] name="value"
              body: BlockStatement[388,390]
      property: Identifier[394,398] name="seen"
  body[5]: ExpressionStatement[400,420]
    expression: CallExpression[400,419]
      callee: MemberExpression[400,411]
        object: Identifier[400,407] name="console"
        property: Identifier[408,411] name="log"
      arguments: Literal[412,418] value="done" raw="\"done\""
```

## prints {"mode":"beautify"}: code

```
(
  class {
    static get seen() {
      console.log("own");
      return 1;
    }
  }
).seen;
class Base {
  static get seen() {
    console.log("inherited");
    return 2;
  }
}
(class extends Base {}).seen;
(
  class {
    static seen() {}
  }
).seen;
(
  class {
    static set seen(value) {}
  }
).seen;
console.log("done");
```

## prints {"mode":"minify"}: code

```
(class{static get seen(){console.log("own");return 1}}).seen;class Base{static get seen(){console.log("inherited");return 2}}(class extends Base{}).seen;(class{static seen(){}}).seen;(class{static set seen(value){}}).seen;console.log("done");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
(class{static get seen(){return console.log("own"),1}}).seen;class Base{static get seen(){return console.log("inherited"),2}}(class extends Base{}).seen;console.log("done");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(class{static get seen(){return console.log("own"),1}}).seen;class Base{static get seen(){return console.log("inherited"),2}}(class extends Base{}).seen;console.log("done");
```

## prints {"mode":"copy"}: code

```
// A read of a class's static getter, its own or its superclass's, runs it.
(class {
	static get seen() {
		console.log("own");
		return 1;
	}
}).seen;
class Base {
	static get seen() {
		console.log("inherited");
		return 2;
	}
}
(class extends Base {}).seen;
// A static method or setter is no getter: the read goes.
(class {
	static seen() {}
}).seen;
(class {
	static set seen(value) {}
}).seen;
console.log("done");

```
