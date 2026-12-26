## tokenizes: tokens

```
comment[0,79|2,79|0,2]// comment[80,112|82,112|80,82]// const[113,118] name[119,122] =[123,124] [[125,126] ][126,127] ;[127,128] const[129,134] name[135,139] =[140,141] ([142,143] name[143,148] )[148,149] =>[150,152] name[153,156] .[156,157] name[157,161] ([161,162] name[162,167] )[167,168] ;[168,169] const[170,175] name[176,182] =[183,184] {[185,186] name[188,192] ([192,193] name[193,198] )[198,199] {[200,201] if[204,206] ([207,208] name[208,213] ==/!=/===/!==[214,217] num[218,219] )[219,220] {[221,222] {[226,227] return[232,238] name[239,242] ;[242,243] }[247,248] }[251,252] else[253,257] if[258,260] ([261,262] name[262,267] ==/!=/===/!==[268,271] num[272,273] )[273,274] {[275,276] return[280,286] name[287,292] ;[292,293] }[296,297] else[298,302] if[303,305] ([306,307] name[307,312] )[312,313] name[314,318] ([318,319] name[319,324] )[324,325] ;[325,326] }[328,329] }[330,331] ;[331,332] for[333,336] ([337,338] name[338,341] name[342,347] =[348,349] num[350,351] ;[351,352] name[353,358] </>/<=/>=[359,360] num[361,362] ;[362,363] name[364,369] ++/--[369,371] )[371,372] {[373,374] name[376,383] .[383,384] name[384,387] ([387,388] name[388,394] ([394,395] name[395,401] .[401,402] name[402,406] ([406,407] name[407,412] )[412,413] )[413,414] ,[414,415] name[416,419] .[419,420] name[420,424] ([424,425] )[425,426] )[426,427] ;[427,428] }[429,430] end=431
```

## parses: tree

```
Program[0,431] sourceType="module"
  body[0]: VariableDeclaration[113,128] kind="const"
    declarations: VariableDeclarator[119,127]
      id: Identifier[119,122] name="log"
      init: ArrayExpression[125,127]
  body[1]: VariableDeclaration[129,169] kind="const"
    declarations: VariableDeclarator[135,168]
      id: Identifier[135,139] name="push"
      init: ArrowFunctionExpression[142,168] expression
        params: Identifier[143,148] name="value"
        body: CallExpression[153,168]
          callee: MemberExpression[153,161]
            object: Identifier[153,156] name="log"
            property: Identifier[157,161] name="push"
          arguments: Identifier[162,167] name="value"
  body[2]: VariableDeclaration[170,332] kind="const"
    declarations: VariableDeclarator[176,331]
      id: Identifier[176,182] name="target"
      init: ObjectExpression[185,331]
        properties: Property[188,329] method kind="init"
          key: Identifier[188,192] name="init"
          value: FunctionExpression[192,329]
            params: Identifier[193,198] name="value"
            body: BlockStatement[200,329]
              body: IfStatement[204,326]
                test: BinaryExpression[208,219] operator="==="
                  left: Identifier[208,213] name="value"
                  right: Literal[218,219] value=1 raw="1"
                consequent: BlockStatement[221,252]
                  body: BlockStatement[226,248]
                    body: ReturnStatement[232,243]
                      argument: Identifier[239,242] name="log"
                alternate: IfStatement[258,326]
                  test: BinaryExpression[262,273] operator="==="
                    left: Identifier[262,267] name="value"
                    right: Literal[272,273] value=2 raw="2"
                  consequent: BlockStatement[275,297]
                    body: ReturnStatement[280,293]
                      argument: Identifier[287,292] name="value"
                  alternate: IfStatement[303,326]
                    test: Identifier[307,312] name="value"
                    consequent: ExpressionStatement[314,326]
                      expression: CallExpression[314,325]
                        callee: Identifier[314,318] name="push"
                        arguments: Identifier[319,324] name="value"
  body[3]: ForStatement[333,430]
    init: VariableDeclaration[338,351] kind="let"
      declarations: VariableDeclarator[342,351]
        id: Identifier[342,347] name="value"
        init: Literal[350,351] value=0 raw="0"
    test: BinaryExpression[353,362] operator="<"
      left: Identifier[353,358] name="value"
      right: Literal[361,362] value=4 raw="4"
    update: UpdateExpression[364,371] operator="++"
      argument: Identifier[364,369] name="value"
    body: BlockStatement[373,430]
      body: ExpressionStatement[376,428]
        expression: CallExpression[376,427]
          callee: MemberExpression[376,387]
            object: Identifier[376,383] name="console"
            property: Identifier[384,387] name="log"
          arguments[0]: CallExpression[388,414]
            callee: Identifier[388,394] name="String"
            arguments: CallExpression[395,413]
              callee: MemberExpression[395,406]
                object: Identifier[395,401] name="target"
                property: Identifier[402,406] name="init"
              arguments: Identifier[407,412] name="value"
          arguments[1]: CallExpression[416,426]
            callee: MemberExpression[416,424]
              object: Identifier[416,419] name="log"
              property: Identifier[420,424] name="join"
```

## prints {"mode":"beautify"}: code

```
const log = [];
const push = (value) => log.push(value);
const target = {
  init(value) {
    if (value === 1) {
      {
        return log;
      }
    } else if (value === 2) {
      return value;
    } else if (value) push(value);
  },
};
for (let value = 0; value < 4; value++) {
  console.log(String(target.init(value)), log.join());
}
```

## prints {"mode":"minify"}: code

```
const log=[];const push=value=>log.push(value);const target={init(value){if(value===1){{return log}}else if(value===2){return value}else if(value)push(value)}};for(let value=0;value<4;value++){console.log(String(target.init(value)),log.join())}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const log=[],push=value=>log.push(value),target={init(value){if(value===1)return log;if(value===2)return value;value&&push(value)}};for(let value=0;value<4;value++)console.log(String(target.init(value)),log.join());
```

## prints {"mode":"copy"}: code

```
// An `else` after a branch that always returns goes, and so does the next one,
// in the `if` that `else` held.
const log = [];
const push = (value) => log.push(value);
const target = {
	init(value) {
		if (value === 1) {
			{
				return log;
			}
		} else if (value === 2) {
			return value;
		} else if (value) push(value);
	}
};
for (let value = 0; value < 4; value++) {
	console.log(String(target.init(value)), log.join());
}

```
