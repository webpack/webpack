## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] )[20,21] {[22,23] switch[25,31] ([32,33] name[33,38] )[38,39] {[40,41] case[44,48] string[49,54|50,53]="bar" :[54,55] return[59,65] string[66,71|67,70]="hit" ;[71,72] default[75,82] :[82,83] return[87,93] string[94,100|95,99]="miss" ;[100,101] }[103,104] }[105,106] name[107,114] .[114,115] name[115,118] ([118,119] [[119,120] string[120,125|121,124]="bar" ,[125,126] {[127,128] name[129,137] ([137,138] )[138,139] {[140,141] throw[142,147] name[148,153] ([153,154] )[154,155] ;[155,156] }[157,158] }[159,160] ][160,161] .[161,162] name[162,165] ([165,166] name[166,171] )[171,172] )[172,173] ;[173,174] end=175
```

## parses: tree

```
Program[0,175] sourceType="module"
  body[0]: FunctionDeclaration[0,106]
    id: Identifier[9,14] name="match"
    params: Identifier[15,20] name="value"
    body: BlockStatement[22,106]
      body: SwitchStatement[25,104]
        discriminant: Identifier[33,38] name="value"
        cases[0]: SwitchCase[44,72]
          test: Literal[49,54] value="bar" raw="\"bar\""
          consequent: ReturnStatement[59,72]
            argument: Literal[66,71] value="hit" raw="\"hit\""
        cases[1]: SwitchCase[75,101]
          consequent: ReturnStatement[87,101]
            argument: Literal[94,100] value="miss" raw="\"miss\""
  body[1]: ExpressionStatement[107,174]
    expression: CallExpression[107,173]
      callee: MemberExpression[107,118]
        object: Identifier[107,114] name="console"
        property: Identifier[115,118] name="log"
      arguments: CallExpression[119,172]
        callee: MemberExpression[119,165]
          object: ArrayExpression[119,161]
            elements[0]: Literal[120,125] value="bar" raw="\"bar\""
            elements[1]: ObjectExpression[127,160]
              properties: Property[129,158] method kind="init"
                key: Identifier[129,137] name="toString"
                value: FunctionExpression[137,158]
                  body: BlockStatement[140,158]
                    body: ThrowStatement[142,156]
                      argument: CallExpression[148,155]
                        callee: Identifier[148,153] name="Error"
          property: Identifier[162,165] name="map"
        arguments: Identifier[166,171] name="match"
```

## prints {"mode":"beautify"}: code

```
function match(value) {
  switch (value) {
    case "bar":
      return "hit";
    default:
      return "miss";
  }
}
console.log(
  [
    "bar",
    {
      toString() {
        throw Error();
      },
    }
  ].map(match)
);
```

## prints {"mode":"minify"}: code

```
function match(value){switch(value){case"bar":return"hit";default:return"miss"}}console.log(["bar",{toString(){throw Error()}}].map(match));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function match(value){return value==="bar"?"hit":"miss"}console.log(["bar",{toString(){throw Error()}}].map(match));
```

## prints {"mode":"copy"}: code

```
function match(value) {
	switch (value) {
		case "bar":
			return "hit";
		default:
			return "miss";
	}
}
console.log(["bar", { toString() { throw Error(); } }].map(match));

```
