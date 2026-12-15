## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] var[11,14] name[15,19] =[20,21] [[22,23] num[23,24] ][24,25] ;[25,26] ([27,28] function[28,36] ([37,38] )[38,39] {[40,41] try[43,46] {[47,48] }[50,51] catch[52,57] ([58,59] name[59,64] )[64,65] {[66,67] var[70,73] name[74,79] ;[79,80] }[82,83] switch[85,91] ([92,93] num[93,94] )[94,95] {[96,97] case[100,104] ([105,106] name[106,111] =[112,113] name[114,118] [[118,119] num[119,120] ][120,121] )[121,122] :[122,123] }[125,126] }[127,128] )[128,129] ([129,130] )[130,131] ;[131,132] name[133,140] .[140,141] name[141,144] ([144,145] name[145,146] )[146,147] ;[147,148] end=149
```

## parses: tree

```
Program[0,149] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="c"
      init: Literal[8,9] value=0 raw="0"
  body[1]: VariableDeclaration[11,26] kind="var"
    declarations: VariableDeclarator[15,25]
      id: Identifier[15,19] name="list"
      init: ArrayExpression[22,25]
        elements: Literal[23,24] value=1 raw="1"
  body[2]: ExpressionStatement[27,132]
    expression: CallExpression[27,131]
      callee: FunctionExpression[28,128]
        body: BlockStatement[40,128]
          body[0]: TryStatement[43,83]
            block: BlockStatement[47,51]
            handler: CatchClause[52,83]
              param: Identifier[59,64] name="error"
              body: BlockStatement[66,83]
                body: VariableDeclaration[70,80] kind="var"
                  declarations: VariableDeclarator[74,79]
                    id: Identifier[74,79] name="value"
          body[1]: SwitchStatement[85,126]
            discriminant: Literal[93,94] value=0 raw="0"
            cases: SwitchCase[100,123]
              test: AssignmentExpression[106,121] operator="="
                left: Identifier[106,111] name="value"
                right: MemberExpression[114,121] computed
                  object: Identifier[114,118] name="list"
                  property: Literal[119,120] value=0 raw="0"
  body[3]: ExpressionStatement[133,148]
    expression: CallExpression[133,147]
      callee: MemberExpression[133,144]
        object: Identifier[133,140] name="console"
        property: Identifier[141,144] name="log"
      arguments: Identifier[145,146] name="c"
```

## prints {"mode":"beautify"}: code

```
var c = 0;
var list = [1];
(
  function() {
    try {} catch (error) {
      var value;
    }
    switch (0) {
      case value = list[0]:
    }
  }
)();
console.log(c);
```

## prints {"mode":"minify"}: code

```
var c=0;var list=[1];(function(){try{}catch(error){var value}switch(0){case value=list[0]:}})();console.log(c);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var c=0,list=[1];(function(){try{}catch(a){var c}c=list[0]})();console.log(c);
```

## prints {"mode":"copy"}: code

```
var c = 0;
var list = [1];
(function () {
	try {
	} catch (error) {
		var value;
	}
	switch (0) {
		case (value = list[0]):
	}
})();
console.log(c);

```
