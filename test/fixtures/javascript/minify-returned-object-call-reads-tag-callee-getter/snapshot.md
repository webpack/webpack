## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[16,19] name[20,26] =[27,28] {[29,30] name[33,36] name[37,38] ([38,39] )[39,40] {[41,42] name[46,53] .[53,54] name[54,57] ([57,58] string[58,70|59,69]="get-callee" )[70,71] ;[71,72] return[76,82] function[83,91] ([92,93] )[93,94] {[95,96] return[101,107] {[108,109] name[110,111] :[111,112] num[113,114] }[115,116] ;[116,117] }[121,122] ;[122,123] }[126,127] }[129,130] ;[130,131] try[133,136] {[137,138] new[141,144] ([145,146] name[146,152] .[152,153] name[153,154] ([154,155] )[155,156] .[156,157] name[157,158] )[158,159] ([159,160] name[160,167] .[167,168] name[168,171] ([171,172] string[172,182|173,181]="argument" )[182,183] )[183,184] ;[184,185] }[187,188] catch[189,194] ([195,196] name[196,201] )[201,202] {[203,204] name[207,214] .[214,215] name[215,218] ([218,219] name[219,224] .[224,225] name[225,229] )[229,230] ;[230,231] }[233,234] try[236,239] {[240,241] name[244,250] .[250,251] name[251,252] ([252,253] )[253,254] .[254,255] name[255,256] `[256,257] template[257,260] ${[260,262] name[262,269] .[269,270] name[270,273] ([273,274] string[274,288|275,287]="substitution" )[288,289] }[289,290] template[290,290] `[290,291] ;[291,292] }[294,295] catch[296,301] ([302,303] name[303,308] )[308,309] {[310,311] name[314,321] .[321,322] name[322,325] ([325,326] name[326,331] .[331,332] name[332,336] )[336,337] ;[337,338] }[340,341] }[342,343] )[343,344] ([344,345] )[345,346] ;[346,347] end=348
```

## parses: tree

```
Program[0,348] sourceType="module"
  body: ExpressionStatement[0,347]
    expression: CallExpression[0,346]
      callee: FunctionExpression[1,343]
        body: BlockStatement[13,343]
          body[0]: VariableDeclaration[16,131] kind="var"
            declarations: VariableDeclarator[20,130]
              id: Identifier[20,26] name="object"
              init: ObjectExpression[29,130]
                properties: Property[33,127] kind="get"
                  key: Identifier[37,38] name="p"
                  value: FunctionExpression[38,127]
                    body: BlockStatement[41,127]
                      body[0]: ExpressionStatement[46,72]
                        expression: CallExpression[46,71]
                          callee: MemberExpression[46,57]
                            object: Identifier[46,53] name="console"
                            property: Identifier[54,57] name="log"
                          arguments: Literal[58,70] value="get-callee" raw="\"get-callee\""
                      body[1]: ReturnStatement[76,123]
                        argument: FunctionExpression[83,122]
                          body: BlockStatement[95,122]
                            body: ReturnStatement[101,117]
                              argument: ObjectExpression[108,116]
                                properties: Property[110,114] kind="init"
                                  key: Identifier[110,111] name="a"
                                  value: Literal[113,114] value=1 raw="1"
          body[1]: TryStatement[133,234]
            block: BlockStatement[137,188]
              body: ExpressionStatement[141,185]
                expression: NewExpression[141,184]
                  callee: MemberExpression[146,158]
                    object: CallExpression[146,156]
                      callee: MemberExpression[146,154]
                        object: Identifier[146,152] name="object"
                        property: Identifier[153,154] name="p"
                    property: Identifier[157,158] name="a"
                  arguments: CallExpression[160,183]
                    callee: MemberExpression[160,171]
                      object: Identifier[160,167] name="console"
                      property: Identifier[168,171] name="log"
                    arguments: Literal[172,182] value="argument" raw="\"argument\""
            handler: CatchClause[189,234]
              param: Identifier[196,201] name="error"
              body: BlockStatement[203,234]
                body: ExpressionStatement[207,231]
                  expression: CallExpression[207,230]
                    callee: MemberExpression[207,218]
                      object: Identifier[207,214] name="console"
                      property: Identifier[215,218] name="log"
                    arguments: MemberExpression[219,229]
                      object: Identifier[219,224] name="error"
                      property: Identifier[225,229] name="name"
          body[2]: TryStatement[236,341]
            block: BlockStatement[240,295]
              body: ExpressionStatement[244,292]
                expression: TaggedTemplateExpression[244,291]
                  tag: MemberExpression[244,256]
                    object: CallExpression[244,254]
                      callee: MemberExpression[244,252]
                        object: Identifier[244,250] name="object"
                        property: Identifier[251,252] name="p"
                    property: Identifier[255,256] name="a"
                  quasi: TemplateLiteral[256,291]
                    quasis[0]: TemplateElement[257,260] value={"raw":"tag","cooked":"tag"}
                    quasis[1]: TemplateElement[290,290] value={"raw":"","cooked":""} tail
                    expressions: CallExpression[262,289]
                      callee: MemberExpression[262,273]
                        object: Identifier[262,269] name="console"
                        property: Identifier[270,273] name="log"
                      arguments: Literal[274,288] value="substitution" raw="\"substitution\""
            handler: CatchClause[296,341]
              param: Identifier[303,308] name="error"
              body: BlockStatement[310,341]
                body: ExpressionStatement[314,338]
                  expression: CallExpression[314,337]
                    callee: MemberExpression[314,325]
                      object: Identifier[314,321] name="console"
                      property: Identifier[322,325] name="log"
                    arguments: MemberExpression[326,336]
                      object: Identifier[326,331] name="error"
                      property: Identifier[332,336] name="name"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var object = {
      get p() {
        console.log("get-callee");
        return function () {
          return { a: 1 };
        };
      },
    };
    try {
      new (object.p().a)(console.log("argument"));
    } catch (error) {
      console.log(error.name);
    }
    try {
      object.p().a`tag${console.log("substitution")}`;
    } catch (error) {
      console.log(error.name);
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var object={get p(){console.log("get-callee");return function(){return{a:1}}}};try{new(object.p().a)(console.log("argument"))}catch(error){console.log(error.name)}try{object.p().a`tag${console.log("substitution")}`}catch(error){console.log(error.name)}})();
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
!function(){var object={get p(){return console.log("get-callee"),function(){return{a:1}}}};try{new(object.p().a)(console.log("argument"))}catch(error){console.log(error.name)}try{object.p().a`tag${console.log("substitution")}`}catch(error){console.log(error.name)}}();
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":true}: code

```
!function(){var o={get p(){return console.log("get-callee"),function(){return{a:1}}}};try{new(o.p().a)(console.log("argument"))}catch(o){console.log(o.name)}try{o.p().a`tag${console.log("substitution")}`}catch(o){console.log(o.name)}}();
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
var object={get p(){return console.log("get-callee"),function(){return{a:1}}}};try{new(object.p().a)(console.log("argument"))}catch(error){console.log(error.name)}try{object.p().a`tag${console.log("substitution")}`}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true}: code

```
var o={get p(){return console.log("get-callee"),function(){return{a:1}}}};try{new(o.p().a)(console.log("argument"))}catch(o){console.log(o.name)}try{o.p().a`tag${console.log("substitution")}`}catch(o){console.log(o.name)}
```

## prints {"mode":"copy"}: code

```
(function () {
	var object = {
		get p() {
			console.log("get-callee");
			return function () {
				return { a: 1 };
			};
		}
	};
	try {
		new (object.p().a)(console.log("argument"));
	} catch (error) {
		console.log(error.name);
	}
	try {
		object.p().a`tag${console.log("substitution")}`;
	} catch (error) {
		console.log(error.name);
	}
})();

```
