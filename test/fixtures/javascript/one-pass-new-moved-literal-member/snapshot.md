## tokenizes: tokens

```
comment[0,74|2,74|0,2]// comment[75,105|77,105|75,77]// var[106,109] name[110,114] =[115,116] {[117,118] name[120,125] :[125,126] function[127,135] ([136,137] )[137,138] {[139,140] name[143,150] .[150,151] name[151,154] ([154,155] string[155,161|156,160]="made" )[161,162] ;[162,163] }[165,166] }[167,168] ;[168,169] new[170,173] name[174,178] .[178,179] name[179,184] ([184,185] )[185,186] ;[186,187] var[188,191] name[192,197] =[198,199] {[200,201] name[203,210] :[210,211] function[212,220] ([221,222] )[222,223] {[224,225] this[228,232] .[232,233] name[233,234] =[235,236] num[237,238] ;[238,239] }[241,242] }[243,244] ;[244,245] name[246,253] .[253,254] name[254,257] ([257,258] new[258,261] name[262,267] .[267,268] name[268,275] ([275,276] )[276,277] .[277,278] name[278,279] )[279,280] ;[280,281] var[282,285] name[286,291] =[292,293] {[294,295] name[297,302] :[302,303] function[304,312] ([313,314] )[314,315] {[316,317] return[320,326] num[327,328] ;[328,329] }[331,332] }[333,334] ;[334,335] name[336,343] .[343,344] name[344,347] ([347,348] typeof[348,354] new[355,358] name[359,364] .[364,365] name[365,370] ([370,371] )[371,372] )[372,373] ;[373,374] end=375
```

## parses: tree

```
Program[0,375] sourceType="module"
  body[0]: VariableDeclaration[106,169] kind="var"
    declarations: VariableDeclarator[110,168]
      id: Identifier[110,114] name="made"
      init: ObjectExpression[117,168]
        properties: Property[120,166] kind="init"
          key: Identifier[120,125] name="Maker"
          value: FunctionExpression[127,166]
            body: BlockStatement[139,166]
              body: ExpressionStatement[143,163]
                expression: CallExpression[143,162]
                  callee: MemberExpression[143,154]
                    object: Identifier[143,150] name="console"
                    property: Identifier[151,154] name="log"
                  arguments: Literal[155,161] value="made" raw="\"made\""
  body[1]: ExpressionStatement[170,187]
    expression: NewExpression[170,186]
      callee: MemberExpression[174,184]
        object: Identifier[174,178] name="made"
        property: Identifier[179,184] name="Maker"
  body[2]: VariableDeclaration[188,245] kind="var"
    declarations: VariableDeclarator[192,244]
      id: Identifier[192,197] name="built"
      init: ObjectExpression[200,244]
        properties: Property[203,242] kind="init"
          key: Identifier[203,210] name="Builder"
          value: FunctionExpression[212,242]
            body: BlockStatement[224,242]
              body: ExpressionStatement[228,239]
                expression: AssignmentExpression[228,238] operator="="
                  left: MemberExpression[228,234]
                    object: ThisExpression[228,232]
                    property: Identifier[233,234] name="x"
                  right: Literal[237,238] value=1 raw="1"
  body[3]: ExpressionStatement[246,281]
    expression: CallExpression[246,280]
      callee: MemberExpression[246,257]
        object: Identifier[246,253] name="console"
        property: Identifier[254,257] name="log"
      arguments: MemberExpression[258,279]
        object: NewExpression[258,277]
          callee: MemberExpression[262,275]
            object: Identifier[262,267] name="built"
            property: Identifier[268,275] name="Builder"
        property: Identifier[278,279] name="x"
  body[4]: VariableDeclaration[282,335] kind="var"
    declarations: VariableDeclarator[286,334]
      id: Identifier[286,291] name="plain"
      init: ObjectExpression[294,334]
        properties: Property[297,332] kind="init"
          key: Identifier[297,302] name="Plain"
          value: FunctionExpression[304,332]
            body: BlockStatement[316,332]
              body: ReturnStatement[320,329]
                argument: Literal[327,328] value=1 raw="1"
  body[5]: ExpressionStatement[336,374]
    expression: CallExpression[336,373]
      callee: MemberExpression[336,347]
        object: Identifier[336,343] name="console"
        property: Identifier[344,347] name="log"
      arguments: UnaryExpression[348,372] prefix operator="typeof"
        argument: NewExpression[355,372]
          callee: MemberExpression[359,370]
            object: Identifier[359,364] name="plain"
            property: Identifier[365,370] name="Plain"
```

## prints {"mode":"beautify"}: code

```
var made =
  {
    Maker: function() {
      console.log("made");
    }
  };
new made.Maker;
var built =
  {
    Builder: function() {
      this.x = 1;
    }
  };
console.log((new built.Builder).x);
var plain =
  {
    Plain: function() {
      return 1;
    }
  };
console.log(typeof new plain.Plain);
```

## prints {"mode":"minify"}: code

```
var made={Maker:function(){console.log("made")}};new made.Maker;var built={Builder:function(){this.x=1}};console.log((new built.Builder).x);var plain={Plain:function(){return 1}};console.log(typeof new plain.Plain);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
new{Maker:function(){console.log("made")}}.Maker,console.log((new{Builder:function(){this.x=1}}.Builder).x),console.log(typeof new{Plain:function(){return 1}}.Plain);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var made={Maker:function(){console.log("made")}};new made.Maker;var built={Builder:function(){this.x=1}};console.log((new built.Builder).x);var plain={Plain:function(){return 1}};console.log(typeof new plain.Plain);
```

## prints {"mode":"copy"}: code

```
// A literal moved to the name `new` reads a constructor off prints whole,
// the member reading it kept.
var made = {
	Maker: function () {
		console.log("made");
	}
};
new made.Maker();
var built = {
	Builder: function () {
		this.x = 1;
	}
};
console.log(new built.Builder().x);
var plain = {
	Plain: function () {
		return 1;
	}
};
console.log(typeof new plain.Plain());

```
