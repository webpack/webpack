## tokenizes: tokens

```
!/~[0,1] ([1,2] function[2,10] ([11,12] )[12,13] {[14,15] var[17,20] name[21,24] =[25,26] num[27,29] ;[29,30] ([32,33] class[33,38] {[39,40] [[43,44] name[44,47] ][47,48] ([48,49] )[49,50] {[51,52] }[52,53] [[56,57] name[57,60] +/-[61,62] num[63,65] ][65,66] ([66,67] )[67,68] {[69,70] }[70,71] }[73,74] )[74,75] ;[75,76] }[77,78] )[78,79] ([79,80] )[80,81] ;[81,82] !/~[83,84] ([84,85] function[85,93] ([94,95] )[95,96] {[97,98] var[100,103] name[104,107] =[108,109] {[110,111] name[114,122] ([122,123] )[123,124] {[125,126] name[130,137] .[137,138] name[138,141] ([141,142] string[142,153|143,152]="converted" )[153,154] ;[154,155] return[159,165] string[166,169|167,168]="k" ;[169,170] }[173,174] }[176,177] ;[177,178] ([180,181] class[181,186] {[187,188] [[191,192] name[192,195] ][195,196] ([196,197] )[197,198] {[199,200] }[200,201] }[203,204] )[204,205] ;[205,206] }[207,208] )[208,209] ([209,210] )[210,211] ;[211,212] name[213,220] .[220,221] name[221,224] ([224,225] string[225,231|226,230]="done" )[231,232] ;[232,233] end=234
```

## parses: tree

```
Program[0,234] sourceType="module"
  body[0]: ExpressionStatement[0,82]
    expression: UnaryExpression[0,81] prefix operator="!"
      argument: CallExpression[1,81]
        callee: FunctionExpression[2,78]
          body: BlockStatement[14,78]
            body[0]: VariableDeclaration[17,30] kind="var"
              declarations: VariableDeclarator[21,29]
                id: Identifier[21,24] name="key"
                init: Literal[27,29] value=42 raw="42"
            body[1]: ExpressionStatement[32,76]
              expression: ClassExpression[33,74]
                body: ClassBody[39,74]
                  body[0]: MethodDefinition[43,53] computed kind="method"
                    key: Identifier[44,47] name="key"
                    value: FunctionExpression[48,53]
                      body: BlockStatement[51,53]
                  body[1]: MethodDefinition[56,71] computed kind="method"
                    key: BinaryExpression[57,65] operator="+"
                      left: Identifier[57,60] name="key"
                      right: Literal[63,65] value=40 raw="40"
                    value: FunctionExpression[66,71]
                      body: BlockStatement[69,71]
  body[1]: ExpressionStatement[83,212]
    expression: UnaryExpression[83,211] prefix operator="!"
      argument: CallExpression[84,211]
        callee: FunctionExpression[85,208]
          body: BlockStatement[97,208]
            body[0]: VariableDeclaration[100,178] kind="var"
              declarations: VariableDeclarator[104,177]
                id: Identifier[104,107] name="key"
                init: ObjectExpression[110,177]
                  properties: Property[114,174] method kind="init"
                    key: Identifier[114,122] name="toString"
                    value: FunctionExpression[122,174]
                      body: BlockStatement[125,174]
                        body[0]: ExpressionStatement[130,155]
                          expression: CallExpression[130,154]
                            callee: MemberExpression[130,141]
                              object: Identifier[130,137] name="console"
                              property: Identifier[138,141] name="log"
                            arguments: Literal[142,153] value="converted" raw="\"converted\""
                        body[1]: ReturnStatement[159,170]
                          argument: Literal[166,169] value="k" raw="\"k\""
            body[1]: ExpressionStatement[180,206]
              expression: ClassExpression[181,204]
                body: ClassBody[187,204]
                  body: MethodDefinition[191,201] computed kind="method"
                    key: Identifier[192,195] name="key"
                    value: FunctionExpression[196,201]
                      body: BlockStatement[199,201]
  body[2]: ExpressionStatement[213,233]
    expression: CallExpression[213,232]
      callee: MemberExpression[213,224]
        object: Identifier[213,220] name="console"
        property: Identifier[221,224] name="log"
      arguments: Literal[225,231] value="done" raw="\"done\""
```

## prints {"mode":"beautify"}: code

```
!function () {
  var key = 42;
  (
    class {
      [key]() {}
      [key + 40]() {}
    }
  );
}();
!function () {
  var key = {
    toString() {
      console.log("converted");
      return "k";
    },
  };
  (
    class {
      [key]() {}
    }
  );
}();
console.log("done");
```

## prints {"mode":"minify"}: code

```
!function(){var key=42;(class{[key](){}[key+40](){}})}();!function(){var key={toString(){console.log("converted");return"k"}};(class{[key](){}})}();console.log("done");
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":false}: code

```
!function(){var key={toString:()=>(console.log("converted"),"k")};(class{[key](){}})}(),console.log("done");
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":true}: code

```
!function(){var e={toString:()=>(console.log("converted"),"k")};(class{[e](){}})}(),console.log("done");
```

## prints {"mode":"copy"}: code

```
!(function () {
	var key = 42;
	(class {
		[key]() {}
		[key + 40]() {}
	});
})();
!(function () {
	var key = {
		toString() {
			console.log("converted");
			return "k";
		}
	};
	(class {
		[key]() {}
	});
})();
console.log("done");

```
