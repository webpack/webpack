## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[16,19] name[20,26] =[27,28] {[29,30] name[33,34] :[34,35] function[36,44] ([45,46] )[46,47] {[48,49] return[53,59] {[60,61] name[62,63] :[63,64] num[65,66] }[67,68] ;[68,69] }[72,73] }[75,76] ;[76,77] try[79,82] {[83,84] new[87,90] ([91,92] ([92,93] name[93,100] .[100,101] name[101,104] ([104,105] string[105,113|106,112]="callee" )[113,114] ,[114,115] name[116,122] .[122,123] name[123,124] )[124,125] ([125,126] )[126,127] .[127,128] name[128,129] )[129,130] ([130,131] name[131,138] .[138,139] name[139,142] ([142,143] string[143,153|144,152]="argument" )[153,154] )[154,155] ;[155,156] }[158,159] catch[160,165] ([166,167] name[167,172] )[172,173] {[174,175] name[178,185] .[185,186] name[186,189] ([189,190] name[190,195] .[195,196] name[196,200] )[200,201] ;[201,202] }[204,205] try[207,210] {[211,212] ([215,216] name[216,223] .[223,224] name[224,227] ([227,228] string[228,236|229,235]="callee" )[236,237] ,[237,238] name[239,245] .[245,246] name[246,247] )[247,248] ([248,249] )[249,250] .[250,251] name[251,252] `[252,253] template[253,256] ${[256,258] name[258,265] .[265,266] name[266,269] ([269,270] string[270,284|271,283]="substitution" )[284,285] }[285,286] template[286,286] `[286,287] ;[287,288] }[290,291] catch[292,297] ([298,299] name[299,304] )[304,305] {[306,307] name[310,317] .[317,318] name[318,321] ([321,322] name[322,327] .[327,328] name[328,332] )[332,333] ;[333,334] }[336,337] }[338,339] )[339,340] ([340,341] )[341,342] ;[342,343] end=344
```

## parses: tree

```
Program[0,344] sourceType="module"
  body: ExpressionStatement[0,343]
    expression: CallExpression[0,342]
      callee: FunctionExpression[1,339]
        body: BlockStatement[13,339]
          body[0]: VariableDeclaration[16,77] kind="var"
            declarations: VariableDeclarator[20,76]
              id: Identifier[20,26] name="object"
              init: ObjectExpression[29,76]
                properties: Property[33,73] kind="init"
                  key: Identifier[33,34] name="p"
                  value: FunctionExpression[36,73]
                    body: BlockStatement[48,73]
                      body: ReturnStatement[53,69]
                        argument: ObjectExpression[60,68]
                          properties: Property[62,66] kind="init"
                            key: Identifier[62,63] name="a"
                            value: Literal[65,66] value=1 raw="1"
          body[1]: TryStatement[79,205]
            block: BlockStatement[83,159]
              body: ExpressionStatement[87,156]
                expression: NewExpression[87,155]
                  callee: MemberExpression[92,129]
                    object: CallExpression[92,127]
                      callee: SequenceExpression[93,124]
                        expressions[0]: CallExpression[93,114]
                          callee: MemberExpression[93,104]
                            object: Identifier[93,100] name="console"
                            property: Identifier[101,104] name="log"
                          arguments: Literal[105,113] value="callee" raw="\"callee\""
                        expressions[1]: MemberExpression[116,124]
                          object: Identifier[116,122] name="object"
                          property: Identifier[123,124] name="p"
                    property: Identifier[128,129] name="a"
                  arguments: CallExpression[131,154]
                    callee: MemberExpression[131,142]
                      object: Identifier[131,138] name="console"
                      property: Identifier[139,142] name="log"
                    arguments: Literal[143,153] value="argument" raw="\"argument\""
            handler: CatchClause[160,205]
              param: Identifier[167,172] name="error"
              body: BlockStatement[174,205]
                body: ExpressionStatement[178,202]
                  expression: CallExpression[178,201]
                    callee: MemberExpression[178,189]
                      object: Identifier[178,185] name="console"
                      property: Identifier[186,189] name="log"
                    arguments: MemberExpression[190,200]
                      object: Identifier[190,195] name="error"
                      property: Identifier[196,200] name="name"
          body[2]: TryStatement[207,337]
            block: BlockStatement[211,291]
              body: ExpressionStatement[215,288]
                expression: TaggedTemplateExpression[215,287]
                  tag: MemberExpression[215,252]
                    object: CallExpression[215,250]
                      callee: SequenceExpression[216,247]
                        expressions[0]: CallExpression[216,237]
                          callee: MemberExpression[216,227]
                            object: Identifier[216,223] name="console"
                            property: Identifier[224,227] name="log"
                          arguments: Literal[228,236] value="callee" raw="\"callee\""
                        expressions[1]: MemberExpression[239,247]
                          object: Identifier[239,245] name="object"
                          property: Identifier[246,247] name="p"
                    property: Identifier[251,252] name="a"
                  quasi: TemplateLiteral[252,287]
                    quasis[0]: TemplateElement[253,256] value={"raw":"tag","cooked":"tag"}
                    quasis[1]: TemplateElement[286,286] value={"raw":"","cooked":""} tail
                    expressions: CallExpression[258,285]
                      callee: MemberExpression[258,269]
                        object: Identifier[258,265] name="console"
                        property: Identifier[266,269] name="log"
                      arguments: Literal[270,284] value="substitution" raw="\"substitution\""
            handler: CatchClause[292,337]
              param: Identifier[299,304] name="error"
              body: BlockStatement[306,337]
                body: ExpressionStatement[310,334]
                  expression: CallExpression[310,333]
                    callee: MemberExpression[310,321]
                      object: Identifier[310,317] name="console"
                      property: Identifier[318,321] name="log"
                    arguments: MemberExpression[322,332]
                      object: Identifier[322,327] name="error"
                      property: Identifier[328,332] name="name"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var object = {
      p: function () {
        return { a: 1 };
      },
    };
    try {
      new ((console.log("callee"), object.p)().a)(console.log("argument"));
    } catch (error) {
      console.log(error.name);
    }
    try {
      (console.log("callee"), object.p)().a`tag${console.log("substitution")}`;
    } catch (error) {
      console.log(error.name);
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var object={p:function(){return{a:1}}};try{new((console.log("callee"),object.p)().a)(console.log("argument"))}catch(error){console.log(error.name)}try{(console.log("callee"),object.p)().a`tag${console.log("substitution")}`}catch(error){console.log(error.name)}})();
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
!function(){var object={p:function(){return{a:1}}};try{new((console.log("callee"),object.p)().a)(console.log("argument"))}catch(error){console.log(error.name)}try{(console.log("callee"),object.p)().a`tag${console.log("substitution")}`}catch(error){console.log(error.name)}}();
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":true}: code

```
!function(){var o={p:function(){return{a:1}}};try{new((console.log("callee"),o.p)().a)(console.log("argument"))}catch(o){console.log(o.name)}try{(console.log("callee"),o.p)().a`tag${console.log("substitution")}`}catch(o){console.log(o.name)}}();
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
var object={p:function(){return{a:1}}};try{new((console.log("callee"),object.p)().a)(console.log("argument"))}catch(error){console.log(error.name)}try{(console.log("callee"),object.p)().a`tag${console.log("substitution")}`}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true}: code

```
var o={p:function(){return{a:1}}};try{new((console.log("callee"),o.p)().a)(console.log("argument"))}catch(o){console.log(o.name)}try{(console.log("callee"),o.p)().a`tag${console.log("substitution")}`}catch(o){console.log(o.name)}
```

## prints {"mode":"copy"}: code

```
(function () {
	var object = {
		p: function () {
			return { a: 1 };
		}
	};
	try {
		new ((console.log("callee"), object.p)().a)(console.log("argument"));
	} catch (error) {
		console.log(error.name);
	}
	try {
		(console.log("callee"), object.p)().a`tag${console.log("substitution")}`;
	} catch (error) {
		console.log(error.name);
	}
})();

```
