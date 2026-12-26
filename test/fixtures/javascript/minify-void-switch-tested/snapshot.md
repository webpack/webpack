## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] ([15,16] function[16,24] ([25,26] )[26,27] {[28,29] switch[31,37] ([38,39] name[39,43] .[43,44] name[44,47] ([47,48] )[48,49] </>/<=/>=[50,51] num[52,53] ?[54,55] num[56,57] :[58,59] num[60,61] )[61,62] {[63,64] case[67,71] num[72,73] :[73,74] name[78,85] .[85,86] name[86,89] ([89,90] string[90,95|91,94]="one" )[95,96] ;[96,97] }[99,100] }[101,102] )[102,103] ([103,104] )[104,105] ;[105,106] name[107,114] .[114,115] name[115,118] ([118,119] name[119,125] )[125,126] ;[126,127] end=128
```

## parses: tree

```
Program[0,128] sourceType="module"
  body[0]: VariableDeclaration[0,106] kind="const"
    declarations: VariableDeclarator[6,105]
      id: Identifier[6,12] name="result"
      init: CallExpression[15,105]
        callee: FunctionExpression[16,102]
          body: BlockStatement[28,102]
            body: SwitchStatement[31,100]
              discriminant: ConditionalExpression[39,61]
                test: BinaryExpression[39,53] operator=">"
                  left: CallExpression[39,49]
                    callee: MemberExpression[39,47]
                      object: Identifier[39,43] name="Date"
                      property: Identifier[44,47] name="now"
                  right: Literal[52,53] value=0 raw="0"
                consequent: Literal[56,57] value=1 raw="1"
                alternate: Literal[60,61] value=2 raw="2"
              cases: SwitchCase[67,97]
                test: Literal[72,73] value=1 raw="1"
                consequent: ExpressionStatement[78,97]
                  expression: CallExpression[78,96]
                    callee: MemberExpression[78,89]
                      object: Identifier[78,85] name="console"
                      property: Identifier[86,89] name="log"
                    arguments: Literal[90,95] value="one" raw="\"one\""
  body[1]: ExpressionStatement[107,127]
    expression: CallExpression[107,126]
      callee: MemberExpression[107,118]
        object: Identifier[107,114] name="console"
        property: Identifier[115,118] name="log"
      arguments: Identifier[119,125] name="result"
```

## prints {"mode":"beautify"}: code

```
const result =
  function () {
    switch (Date.now() > 0 ? 1 : 2) {
      case 1:
      console.log("one");
    }
  }();
console.log(result);
```

## prints {"mode":"minify"}: code

```
const result=function(){switch(Date.now()>0?1:2){case 1:console.log("one")}}();console.log(result);
```

## prints {"mode":"minify","compress":{"passes":1},"module":false,"mangle":true}: code

```
const result=function(){(Date.now()>0?1:2)===1&&console.log("one")}();console.log(result);
```

## prints {"mode":"copy"}: code

```
const result = (function () {
	switch (Date.now() > 0 ? 1 : 2) {
		case 1:
			console.log("one");
	}
})();
console.log(result);

```
