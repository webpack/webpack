## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[16,19] name[20,26] =[27,28] {[29,30] name[33,34] :[34,35] function[36,44] ([45,46] )[46,47] {[48,49] return[53,59] {[60,61] name[62,63] :[63,64] regexp[65,68|66,67]=/x/ }[69,70] ;[70,71] }[74,75] }[77,78] ;[78,79] try[81,84] {[85,86] new[89,92] ([93,94] name[94,100] .[100,101] name[101,102] ([102,103] )[103,104] .[104,105] name[105,106] )[106,107] ([107,108] name[108,115] .[115,116] name[116,119] ([119,120] string[120,130|121,129]="argument" )[130,131] )[131,132] ;[132,133] }[135,136] catch[137,142] ([143,144] name[144,149] )[149,150] {[151,152] name[155,162] .[162,163] name[163,166] ([166,167] name[167,172] .[172,173] name[173,177] )[177,178] ;[178,179] }[181,182] }[183,184] )[184,185] ([185,186] )[186,187] ;[187,188] end=189
```

## parses: tree

```
Program[0,189] sourceType="module"
  body: ExpressionStatement[0,188]
    expression: CallExpression[0,187]
      callee: FunctionExpression[1,184]
        body: BlockStatement[13,184]
          body[0]: VariableDeclaration[16,79] kind="var"
            declarations: VariableDeclarator[20,78]
              id: Identifier[20,26] name="object"
              init: ObjectExpression[29,78]
                properties: Property[33,75] kind="init"
                  key: Identifier[33,34] name="p"
                  value: FunctionExpression[36,75]
                    body: BlockStatement[48,75]
                      body: ReturnStatement[53,71]
                        argument: ObjectExpression[60,70]
                          properties: Property[62,68] kind="init"
                            key: Identifier[62,63] name="a"
                            value: Literal[65,68] raw="/x/"
          body[1]: TryStatement[81,182]
            block: BlockStatement[85,136]
              body: ExpressionStatement[89,133]
                expression: NewExpression[89,132]
                  callee: MemberExpression[94,106]
                    object: CallExpression[94,104]
                      callee: MemberExpression[94,102]
                        object: Identifier[94,100] name="object"
                        property: Identifier[101,102] name="p"
                    property: Identifier[105,106] name="a"
                  arguments: CallExpression[108,131]
                    callee: MemberExpression[108,119]
                      object: Identifier[108,115] name="console"
                      property: Identifier[116,119] name="log"
                    arguments: Literal[120,130] value="argument" raw="\"argument\""
            handler: CatchClause[137,182]
              param: Identifier[144,149] name="error"
              body: BlockStatement[151,182]
                body: ExpressionStatement[155,179]
                  expression: CallExpression[155,178]
                    callee: MemberExpression[155,166]
                      object: Identifier[155,162] name="console"
                      property: Identifier[163,166] name="log"
                    arguments: MemberExpression[167,177]
                      object: Identifier[167,172] name="error"
                      property: Identifier[173,177] name="name"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var object = {
      p: function () {
        return { a: /x/ };
      },
    };
    try {
      new (object.p().a)(console.log("argument"));
    } catch (error) {
      console.log(error.name);
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var object={p:function(){return{a:/x/}}};try{new(object.p().a)(console.log("argument"))}catch(error){console.log(error.name)}})();
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
try{new{a:/x/}.a(console.log("argument"))}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":true}: code

```
try{new{a:/x/}.a(console.log("argument"))}catch(o){console.log(o.name)}
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
try{new{a:/x/}.a(console.log("argument"))}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true}: code

```
try{new{a:/x/}.a(console.log("argument"))}catch(o){console.log(o.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: code

```
try{new{a:/x/}.a(console.log("argument"))}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false,"map":true}: map

```
1:0 try <- 7:1
1:3 { <- 7:5
1:4 new <- 8:2
1:7 { <- 4:10
1:8 a: <- 4:12
1:10 /x/}.a( <- 4:15
1:17 console.log( <- 8:21 console
1:29 "argument"))} <- 8:33
1:42 catch( <- 9:3
1:48 error){ <- 9:10 error
1:55 console.log( <- 10:2 console
1:67 error.name)} <- 10:14 error
```

## prints {"mode":"copy"}: code

```
(function () {
	var object = {
		p: function () {
			return { a: /x/ };
		}
	};
	try {
		new (object.p().a)(console.log("argument"));
	} catch (error) {
		console.log(error.name);
	}
})();

```
