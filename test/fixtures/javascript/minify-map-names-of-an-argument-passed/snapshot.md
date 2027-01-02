## tokenizes: tokens

```
comment[0,79|2,79|0,2]// comment[80,156|82,156|80,82]// function[157,165] name[166,171] ([171,172] name[172,177] ,[177,178] name[179,184] )[184,185] {[186,187] const[189,194] name[195,199] =[200,201] ([202,203] name[203,207] )[207,208] =>[209,211] ([212,213] {[213,214] name[215,219] ,[219,220] name[221,226] :[226,227] [[228,229] name[229,233] ,[233,234] name[235,239] ][239,240] }[241,242] )[242,243] ;[243,244] const[246,251] name[252,256] =[257,258] ([259,260] name[260,265] )[265,266] =>[267,269] name[270,274] ([274,275] name[275,280] )[280,281] ;[281,282] return[284,290] [[291,292] ([295,296] function[296,304] ([305,306] name[306,309] )[309,310] {[311,312] return[316,322] {[323,324] name[325,326] :[326,327] name[328,331] ,[331,332] name[333,334] :[334,335] name[336,339] }[340,341] ;[341,342] }[345,346] )[346,347] ([347,348] name[348,353] )[353,354] ,[354,355] name[358,362] ([362,363] name[363,368] )[368,369] ][371,372] ;[372,373] }[374,375] name[376,383] .[383,384] name[384,387] ([387,388] name[388,392] .[392,393] name[393,402] ([402,403] name[403,408] ([408,409] num[409,410] ,[410,411] num[412,413] )[413,414] )[414,415] ,[415,416] name[417,421] .[421,422] name[422,431] ([431,432] name[432,437] ([437,438] num[438,439] ,[439,440] num[441,442] )[442,443] )[443,444] )[444,445] ;[445,446] end=447
```

## parses: tree

```
Program[0,447] sourceType="module"
  body[0]: FunctionDeclaration[157,375]
    id: Identifier[166,171] name="outer"
    params[0]: Identifier[172,177] name="value"
    params[1]: Identifier[179,184] name="other"
    body: BlockStatement[186,375]
      body[0]: VariableDeclaration[189,244] kind="const"
        declarations: VariableDeclarator[195,243]
          id: Identifier[195,199] name="wrap"
          init: ArrowFunctionExpression[202,243] expression
            params: Identifier[203,207] name="item"
            body: ObjectExpression[213,242]
              properties[0]: Property[215,219] shorthand kind="init"
                key: Identifier[215,219] name="item"
                value: Identifier[215,219] name="item"
              properties[1]: Property[221,240] kind="init"
                key: Identifier[221,226] name="twice"
                value: ArrayExpression[228,240]
                  elements[0]: Identifier[229,233] name="item"
                  elements[1]: Identifier[235,239] name="item"
      body[1]: VariableDeclaration[246,282] kind="const"
        declarations: VariableDeclarator[252,281]
          id: Identifier[252,256] name="pass"
          init: ArrowFunctionExpression[259,281] expression
            params: Identifier[260,265] name="inner"
            body: CallExpression[270,281]
              callee: Identifier[270,274] name="wrap"
              arguments: Identifier[275,280] name="inner"
      body[2]: ReturnStatement[284,373]
        argument: ArrayExpression[291,372]
          elements[0]: CallExpression[295,354]
            callee: FunctionExpression[296,346]
              params: Identifier[306,309] name="key"
              body: BlockStatement[311,346]
                body: ReturnStatement[316,342]
                  argument: ObjectExpression[323,341]
                    properties[0]: Property[325,331] kind="init"
                      key: Identifier[325,326] name="a"
                      value: Identifier[328,331] name="key"
                    properties[1]: Property[333,339] kind="init"
                      key: Identifier[333,334] name="b"
                      value: Identifier[336,339] name="key"
            arguments: Identifier[348,353] name="value"
          elements[1]: CallExpression[358,369]
            callee: Identifier[358,362] name="pass"
            arguments: Identifier[363,368] name="other"
  body[1]: ExpressionStatement[376,446]
    expression: CallExpression[376,445]
      callee: MemberExpression[376,387]
        object: Identifier[376,383] name="console"
        property: Identifier[384,387] name="log"
      arguments[0]: CallExpression[388,415]
        callee: MemberExpression[388,402]
          object: Identifier[388,392] name="JSON"
          property: Identifier[393,402] name="stringify"
        arguments: CallExpression[403,414]
          callee: Identifier[403,408] name="outer"
          arguments[0]: Literal[409,410] value=1 raw="1"
          arguments[1]: Literal[412,413] value=2 raw="2"
      arguments[1]: CallExpression[417,444]
        callee: MemberExpression[417,431]
          object: Identifier[417,421] name="JSON"
          property: Identifier[422,431] name="stringify"
        arguments: CallExpression[432,443]
          callee: Identifier[432,437] name="outer"
          arguments[0]: Literal[438,439] value=3 raw="3"
          arguments[1]: Literal[441,442] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function outer(value, other) {
  const wrap = (item) => ({ item: item, twice: [item, item] });
  const pass = (inner) => wrap(inner);
  return [
    function (key) {
      return { a: key, b: key };
    }(value),
    pass(other)
  ];
}
console.log(JSON.stringify(outer(1, 2)), JSON.stringify(outer(3, 4)));
```

## prints {"mode":"minify"}: code

```
function outer(value,other){const wrap=item=>({item:item,twice:[item,item]});const pass=inner=>wrap(inner);return[function(key){return{a:key,b:key}}(value),pass(other)]}console.log(JSON.stringify(outer(1,2)),JSON.stringify(outer(3,4)));
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{}}: code

```
function outer(e,t){return[{a:e,b:e},{item:t,twice:[t,t]}]}console.log(JSON.stringify(outer(1,2)),JSON.stringify(outer(3,4)));
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{},"map":true}: code

```
function outer(e,t){return[{a:e,b:e},{item:t,twice:[t,t]}]}console.log(JSON.stringify(outer(1,2)),JSON.stringify(outer(3,4)));
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{},"map":true}: map

```
1:0 function  <- 3:0
1:9 outer( <- 3:9 outer
1:15 e, <- 3:15 value
1:17 t){ <- 3:22 other
1:20 return <- 6:1
1:26 [ <- 6:8
1:27 { <- 8:10
1:28 a: <- 8:12
1:30 e, <- 8:15 key
1:32 b: <- 8:20
1:34 e}, <- 8:23 key
1:37 { <- 4:25
1:38 item: <- 4:27
1:43 t, <- 4:27 item
1:45 twice: <- 4:33
1:51 [ <- 4:40
1:52 t, <- 4:41 item
1:54 t]}]} <- 4:47 item
1:59 console.log( <- 13:0 console
1:71 JSON.stringify( <- 13:12 JSON
1:86 outer( <- 13:27 outer
1:92 1, <- 13:33
1:94 2)), <- 13:36
1:98 JSON.stringify( <- 13:41 JSON
1:113 outer( <- 13:56 outer
1:119 3, <- 13:62
1:121 4))); <- 13:65
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false,"map":true}: code

```
function outer(value,other){return[{a:value,b:value},{item:other,twice:[other,other]}]}console.log(JSON.stringify(outer(1,2)),JSON.stringify(outer(3,4)));
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false,"map":true}: map

```
1:0 function  <- 3:0
1:9 outer( <- 3:9 outer
1:15 value, <- 3:15 value
1:21 other){ <- 3:22 other
1:28 return <- 6:1
1:34 [ <- 6:8
1:35 { <- 8:10
1:36 a: <- 8:12
1:38 value, <- 8:15 key
1:44 b: <- 8:20
1:46 value}, <- 8:23 key
1:53 { <- 4:25
1:54 item: <- 4:27
1:59 other, <- 4:27 item
1:65 twice: <- 4:33
1:71 [ <- 4:40
1:72 other, <- 4:41 item
1:78 other]}]} <- 4:47 item
1:87 console.log( <- 13:0 console
1:99 JSON.stringify( <- 13:12 JSON
1:114 outer( <- 13:27 outer
1:120 1, <- 13:33
1:122 2)), <- 13:36
1:126 JSON.stringify( <- 13:41 JSON
1:141 outer( <- 13:56 outer
1:147 3, <- 13:62
1:149 4))); <- 13:65
```

## prints {"mode":"copy"}: code

```
// A parameter printing as the name passed for it is mapped under its own name,
// the one the source holds there, also where that name was passed on again.
function outer(value, other) {
	const wrap = (item) => ({ item, twice: [item, item] });
	const pass = (inner) => wrap(inner);
	return [
		(function (key) {
			return { a: key, b: key };
		})(value),
		pass(other)
	];
}
console.log(JSON.stringify(outer(1, 2)), JSON.stringify(outer(3, 4)));

```
