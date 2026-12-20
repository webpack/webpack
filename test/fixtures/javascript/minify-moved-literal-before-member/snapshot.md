## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] name[16,22] .[22,23] name[23,32] .[32,33] name[33,38] =[39,40] string[41,49|42,48]="number" ;[49,50] function[52,60] name[61,67] ([67,68] )[68,69] {[70,71] var[74,77] name[78,79] =[80,81] num[82,83] ;[83,84] name[87,88] _=[89,91] num[92,93] ;[93,94] return[97,103] name[104,105] ;[105,106] }[108,109] function[111,119] name[120,128] ([128,129] )[129,130] {[131,132] var[135,138] name[139,144] =[145,146] num[147,148] ;[148,149] return[152,158] name[159,164] ;[164,165] }[167,168] name[170,177] .[177,178] name[178,181] ([181,182] name[182,188] ([188,189] )[189,190] .[190,191] name[191,196] ,[196,197] name[198,206] ([206,207] )[207,208] .[208,209] name[209,214] )[214,215] ;[215,216] }[217,218] )[218,219] ([219,220] )[220,221] ;[221,222] end=223
```

## parses: tree

```
Program[0,223] sourceType="module"
  body: ExpressionStatement[0,222]
    expression: CallExpression[0,221]
      callee: FunctionExpression[1,218]
        body: BlockStatement[13,218]
          body[0]: ExpressionStatement[16,50]
            expression: AssignmentExpression[16,49] operator="="
              left: MemberExpression[16,38]
                object: MemberExpression[16,32]
                  object: Identifier[16,22] name="Number"
                  property: Identifier[23,32] name="prototype"
                property: Identifier[33,38] name="label"
              right: Literal[41,49] value="number" raw="\"number\""
          body[1]: FunctionDeclaration[52,109]
            id: Identifier[61,67] name="packed"
            body: BlockStatement[70,109]
              body[0]: VariableDeclaration[74,84] kind="var"
                declarations: VariableDeclarator[78,83]
                  id: Identifier[78,79] name="b"
                  init: Literal[82,83] value=0 raw="0"
              body[1]: ExpressionStatement[87,94]
                expression: AssignmentExpression[87,93] operator="|="
                  left: Identifier[87,88] name="b"
                  right: Literal[92,93] value=5 raw="5"
              body[2]: ReturnStatement[97,106]
                argument: Identifier[104,105] name="b"
          body[2]: FunctionDeclaration[111,168]
            id: Identifier[120,128] name="constant"
            body: BlockStatement[131,168]
              body[0]: VariableDeclaration[135,149] kind="var"
                declarations: VariableDeclarator[139,148]
                  id: Identifier[139,144] name="value"
                  init: Literal[147,148] value=7 raw="7"
              body[1]: ReturnStatement[152,165]
                argument: Identifier[159,164] name="value"
          body[3]: ExpressionStatement[170,216]
            expression: CallExpression[170,215]
              callee: MemberExpression[170,181]
                object: Identifier[170,177] name="console"
                property: Identifier[178,181] name="log"
              arguments[0]: MemberExpression[182,196]
                object: CallExpression[182,190]
                  callee: Identifier[182,188] name="packed"
                property: Identifier[191,196] name="label"
              arguments[1]: MemberExpression[198,214]
                object: CallExpression[198,208]
                  callee: Identifier[198,206] name="constant"
                property: Identifier[209,214] name="label"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    Number.prototype.label = "number";
    function packed() {
      var b = 0;
      b |= 5;
      return b;
    }
    function constant() {
      var value = 7;
      return value;
    }
    console.log(packed().label, constant().label);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){Number.prototype.label="number";function packed(){var b=0;b|=5;return b}function constant(){var value=7;return value}console.log(packed().label,constant().label)})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Number.prototype.label="number",console.log(5..label,7..label);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
Number.prototype.label=`number`,console.log(5..label,7..label);
```

## prints {"mode":"copy"}: code

```
(function () {
	Number.prototype.label = "number";
	function packed() {
		var b = 0;
		b |= 5;
		return b;
	}
	function constant() {
		var value = 7;
		return value;
	}
	console.log(packed().label, constant().label);
})();

```
