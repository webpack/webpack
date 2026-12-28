## tokenizes: tokens

```
name[0,10] .[10,11] name[11,14] =[15,16] ([17,18] name[18,23] ,[23,24] name[25,30] )[30,31] =>[32,34] {[35,36] const[38,43] name[44,49] =[50,51] name[52,57] ?[58,59] name[60,65] :[66,67] num[68,69] ;[69,70] name[72,78] ([78,79] [[79,80] name[80,85] ,[85,86] name[87,92] ][92,93] .[93,94] name[94,98] ([98,99] )[99,100] ,[100,101] name[102,107] ,[107,108] [[109,110] name[110,115] ,[115,116] name[117,122] ][122,123] ,[123,124] ([125,126] name[126,132] )[132,133] =>[134,136] {[137,138] const[141,146] name[147,152] =[153,154] [[155,156] name[156,162] ,[162,163] name[164,169] ?[170,171] name[172,177] :[178,179] num[180,181] ][181,182] .[182,183] name[183,187] ([187,188] )[188,189] ;[189,190] return[193,199] name[200,205] +/-[206,207] name[208,213] ;[213,214] }[216,217] )[217,218] ;[218,219] }[220,221] ;[221,222] function[224,232] name[233,239] ([239,240] name[240,245] ,[245,246] name[247,253] ,[253,254] name[255,260] ,[260,261] name[262,270] )[270,271] {[272,273] name[275,283] ([283,284] name[284,289] ?[290,291] name[292,298] :[299,300] num[301,302] )[302,303] ;[303,304] for[306,309] ([310,311] const[311,316] name[317,321] name[322,324] [[325,326] num[326,327] ,[327,328] num[329,330] ][330,331] )[331,332] name[333,340] .[340,341] name[341,344] ([344,345] name[345,350] .[350,351] name[351,355] ([355,356] )[356,357] ,[357,358] name[359,363] )[363,364] ;[364,365] }[366,367] name[369,379] .[379,380] name[380,383] ([383,384] num[384,385] ,[385,386] num[387,388] )[388,389] ;[389,390] end=391
```

## parses: tree

```
Program[0,391] sourceType="module"
  body[0]: ExpressionStatement[0,222]
    expression: AssignmentExpression[0,221] operator="="
      left: MemberExpression[0,14]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,14] name="run"
      right: ArrowFunctionExpression[17,221]
        params[0]: Identifier[18,23] name="value"
        params[1]: Identifier[25,30] name="other"
        body: BlockStatement[35,221]
          body[0]: VariableDeclaration[38,70] kind="const"
            declarations: VariableDeclarator[44,69]
              id: Identifier[44,49] name="local"
              init: ConditionalExpression[52,69]
                test: Identifier[52,57] name="value"
                consequent: Identifier[60,65] name="value"
                alternate: Literal[68,69] value=5 raw="5"
          body[1]: ExpressionStatement[72,219]
            expression: CallExpression[72,218]
              callee: Identifier[72,78] name="helper"
              arguments[0]: CallExpression[79,100]
                callee: MemberExpression[79,98]
                  object: ArrayExpression[79,93]
                    elements[0]: Identifier[80,85] name="local"
                    elements[1]: Identifier[87,92] name="value"
                  property: Identifier[94,98] name="join"
              arguments[1]: Identifier[102,107] name="local"
              arguments[2]: ArrayExpression[109,123]
                elements[0]: Identifier[110,115] name="value"
                elements[1]: Identifier[117,122] name="other"
              arguments[3]: ArrowFunctionExpression[125,217]
                params: Identifier[126,132] name="joined"
                body: BlockStatement[137,217]
                  body[0]: VariableDeclaration[141,190] kind="const"
                    declarations: VariableDeclarator[147,189]
                      id: Identifier[147,152] name="inner"
                      init: CallExpression[155,189]
                        callee: MemberExpression[155,187]
                          object: ArrayExpression[155,182]
                            elements[0]: Identifier[156,162] name="joined"
                            elements[1]: ConditionalExpression[164,181]
                              test: Identifier[164,169] name="other"
                              consequent: Identifier[172,177] name="other"
                              alternate: Literal[180,181] value=1 raw="1"
                          property: Identifier[183,187] name="join"
                  body[1]: ReturnStatement[193,214]
                    argument: BinaryExpression[200,213] operator="+"
                      left: Identifier[200,205] name="local"
                      right: Identifier[208,213] name="inner"
  body[1]: FunctionDeclaration[224,367]
    id: Identifier[233,239] name="helper"
    params[0]: Identifier[240,245] name="first"
    params[1]: Identifier[247,253] name="second"
    params[2]: Identifier[255,260] name="third"
    params[3]: Identifier[262,270] name="callback"
    body: BlockStatement[272,367]
      body[0]: ExpressionStatement[275,304]
        expression: CallExpression[275,303]
          callee: Identifier[275,283] name="callback"
          arguments: ConditionalExpression[284,302]
            test: Identifier[284,289] name="first"
            consequent: Identifier[292,298] name="second"
            alternate: Literal[301,302] value=5 raw="5"
      body[1]: ForOfStatement[306,365]
        left: VariableDeclaration[311,321] kind="const"
          declarations: VariableDeclarator[317,321]
            id: Identifier[317,321] name="item"
        right: ArrayExpression[325,331]
          elements[0]: Literal[326,327] value=1 raw="1"
          elements[1]: Literal[329,330] value=2 raw="2"
        body: ExpressionStatement[333,365]
          expression: CallExpression[333,364]
            callee: MemberExpression[333,344]
              object: Identifier[333,340] name="console"
              property: Identifier[341,344] name="log"
            arguments[0]: CallExpression[345,357]
              callee: MemberExpression[345,355]
                object: Identifier[345,350] name="third"
                property: Identifier[351,355] name="join"
            arguments[1]: Identifier[359,363] name="item"
  body[2]: ExpressionStatement[369,390]
    expression: CallExpression[369,389]
      callee: MemberExpression[369,383]
        object: Identifier[369,379] name="globalThis"
        property: Identifier[380,383] name="run"
      arguments[0]: Literal[384,385] value=1 raw="1"
      arguments[1]: Literal[387,388] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
globalThis.run = (value, other) => {
  const local = value ? value : 5;
  helper(
    [local, value].join(),
    local,
    [value, other],
    (joined) => {
      const inner = [joined, other ? other : 1].join();
      return local + inner;
    }
  );
};

function helper(first, second, third, callback) {
  callback(first ? second : 5);
  for (const item of [1, 2]) console.log(third.join(), item);
}

globalThis.run(1, 3);
```

## prints {"mode":"minify"}: code

```
globalThis.run=(value,other)=>{const local=value?value:5;helper([local,value].join(),local,[value,other],joined=>{const inner=[joined,other?other:1].join();return local+inner})};function helper(first,second,third,callback){callback(first?second:5);for(const item of[1,2])console.log(third.join(),item)}globalThis.run(1,3);
```

## prints {"mode":"minify","compress":{},"mangle":false,"sourceType":"module"}: code

```
globalThis.run=(value,other)=>{let local=value||5;!function(first,second,third){{let inner=[first?second:5,other||1].join();local+inner}for(let item of[1,2])console.log(third.join(),item)}([local,value].join(),local,[value,other])},globalThis.run(1,3);
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"module"}: code

```
globalThis.run=(o,l)=>{let e=o||5;!function(r,i,a){{let n=[r?i:5,l||1].join();e+n}for(let o of[1,2])console.log(a.join(),o)}([e,o].join(),e,[o,l])},globalThis.run(1,3);
```

## prints {"mode":"copy"}: code

```
globalThis.run = (value, other) => {
	const local = value ? value : 5;
	helper([local, value].join(), local, [value, other], (joined) => {
		const inner = [joined, other ? other : 1].join();
		return local + inner;
	});
};

function helper(first, second, third, callback) {
	callback(first ? second : 5);
	for (const item of [1, 2]) console.log(third.join(), item);
}

globalThis.run(1, 3);

```
