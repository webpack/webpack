## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] comment[14,90|16,90|14,16]// ([91,92] {[92,93] }[93,94] =[95,96] num[97,98] )[98,99] ;[99,100] ([101,102] {[102,103] }[103,104] =[105,106] [[107,108] ][108,109] )[109,110] ;[110,111] ([112,113] {[113,114] }[114,115] =[116,117] false[118,123] )[123,124] ;[124,125] ([126,127] {[127,128] }[128,129] =[130,131] string[132,134|133,133]="" )[134,135] ;[135,136] ([137,138] {[138,139] }[139,140] =[141,142] function[143,151] ([152,153] )[153,154] {[155,156] }[156,157] )[157,158] ;[158,159] comment[160,204|162,204|160,162]// try[205,208] {[209,210] ([212,213] {[213,214] }[214,215] =[216,217] null[218,222] )[222,223] ;[223,224] name[226,229] .[229,230] name[230,234] ([234,235] string[235,248|236,247]="wrong: null" )[248,249] ;[249,250] }[251,252] catch[253,258] ([259,260] name[260,265] )[265,266] {[267,268] name[270,273] .[273,274] name[274,278] ([278,279] name[279,284] .[284,285] name[285,289] )[289,290] ;[290,291] }[292,293] try[294,297] {[298,299] ([301,302] {[302,303] }[303,304] =[305,306] void[307,311] num[312,313] )[313,314] ;[314,315] name[317,320] .[320,321] name[321,325] ([325,326] string[326,344|327,343]="wrong: undefined" )[344,345] ;[345,346] }[347,348] catch[349,354] ([355,356] name[356,361] )[361,362] {[363,364] name[366,369] .[369,370] name[370,374] ([374,375] name[375,380] .[380,381] name[381,385] )[385,386] ;[386,387] }[388,389] ([390,391] {[391,392] }[392,393] =[394,395] ([396,397] name[397,400] .[400,401] name[401,405] ([405,406] string[406,414|407,413]="effect" )[414,415] ,[415,416] {[417,418] }[418,419] )[419,420] )[420,421] ;[421,422] ([423,424] {[424,425] }[425,426] =[427,428] [[429,430] name[430,433] .[433,434] name[434,438] ([438,439] string[439,448|440,447]="element" )[448,449] ][449,450] )[450,451] ;[451,452] name[453,456] .[456,457] name[457,461] ([461,462] ([462,463] {[463,464] }[464,465] =[466,467] num[468,469] )[469,470] )[470,471] ;[471,472] name[473,480] .[480,481] name[481,484] ([484,485] name[485,489] .[489,490] name[490,499] ([499,500] name[500,503] )[503,504] )[504,505] ;[505,506] end=507
```

## parses: tree

```
Program[0,507] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: ExpressionStatement[91,100]
    expression: AssignmentExpression[92,98] operator="="
      left: ObjectPattern[92,94]
      right: Literal[97,98] value=0 raw="0"
  body[2]: ExpressionStatement[101,111]
    expression: AssignmentExpression[102,109] operator="="
      left: ObjectPattern[102,104]
      right: ArrayExpression[107,109]
  body[3]: ExpressionStatement[112,125]
    expression: AssignmentExpression[113,123] operator="="
      left: ObjectPattern[113,115]
      right: Literal[118,123] value=false raw="false"
  body[4]: ExpressionStatement[126,136]
    expression: AssignmentExpression[127,134] operator="="
      left: ObjectPattern[127,129]
      right: Literal[132,134] raw="\"\""
  body[5]: ExpressionStatement[137,159]
    expression: AssignmentExpression[138,157] operator="="
      left: ObjectPattern[138,140]
      right: FunctionExpression[143,157]
        body: BlockStatement[155,157]
  body[6]: TryStatement[205,293]
    block: BlockStatement[209,252]
      body[0]: ExpressionStatement[212,224]
        expression: AssignmentExpression[213,222] operator="="
          left: ObjectPattern[213,215]
          right: Literal[218,222] raw="null"
      body[1]: ExpressionStatement[226,250]
        expression: CallExpression[226,249]
          callee: MemberExpression[226,234]
            object: Identifier[226,229] name="log"
            property: Identifier[230,234] name="push"
          arguments: Literal[235,248] value="wrong: null" raw="\"wrong: null\""
    handler: CatchClause[253,293]
      param: Identifier[260,265] name="error"
      body: BlockStatement[267,293]
        body: ExpressionStatement[270,291]
          expression: CallExpression[270,290]
            callee: MemberExpression[270,278]
              object: Identifier[270,273] name="log"
              property: Identifier[274,278] name="push"
            arguments: MemberExpression[279,289]
              object: Identifier[279,284] name="error"
              property: Identifier[285,289] name="name"
  body[7]: TryStatement[294,389]
    block: BlockStatement[298,348]
      body[0]: ExpressionStatement[301,315]
        expression: AssignmentExpression[302,313] operator="="
          left: ObjectPattern[302,304]
          right: UnaryExpression[307,313] prefix operator="void"
            argument: Literal[312,313] value=0 raw="0"
      body[1]: ExpressionStatement[317,346]
        expression: CallExpression[317,345]
          callee: MemberExpression[317,325]
            object: Identifier[317,320] name="log"
            property: Identifier[321,325] name="push"
          arguments: Literal[326,344] value="wrong: undefined" raw="\"wrong: undefined\""
    handler: CatchClause[349,389]
      param: Identifier[356,361] name="error"
      body: BlockStatement[363,389]
        body: ExpressionStatement[366,387]
          expression: CallExpression[366,386]
            callee: MemberExpression[366,374]
              object: Identifier[366,369] name="log"
              property: Identifier[370,374] name="push"
            arguments: MemberExpression[375,385]
              object: Identifier[375,380] name="error"
              property: Identifier[381,385] name="name"
  body[8]: ExpressionStatement[390,422]
    expression: AssignmentExpression[391,420] operator="="
      left: ObjectPattern[391,393]
      right: SequenceExpression[397,419]
        expressions[0]: CallExpression[397,415]
          callee: MemberExpression[397,405]
            object: Identifier[397,400] name="log"
            property: Identifier[401,405] name="push"
          arguments: Literal[406,414] value="effect" raw="\"effect\""
        expressions[1]: ObjectExpression[417,419]
  body[9]: ExpressionStatement[423,452]
    expression: AssignmentExpression[424,450] operator="="
      left: ObjectPattern[424,426]
      right: ArrayExpression[429,450]
        elements: CallExpression[430,449]
          callee: MemberExpression[430,438]
            object: Identifier[430,433] name="log"
            property: Identifier[434,438] name="push"
          arguments: Literal[439,448] value="element" raw="\"element\""
  body[10]: ExpressionStatement[453,472]
    expression: CallExpression[453,471]
      callee: MemberExpression[453,461]
        object: Identifier[453,456] name="log"
        property: Identifier[457,461] name="push"
      arguments: AssignmentExpression[463,469] operator="="
        left: ObjectPattern[463,465]
        right: Literal[468,469] value=1 raw="1"
  body[11]: ExpressionStatement[473,506]
    expression: CallExpression[473,505]
      callee: MemberExpression[473,484]
        object: Identifier[473,480] name="console"
        property: Identifier[481,484] name="log"
      arguments: CallExpression[485,504]
        callee: MemberExpression[485,499]
          object: Identifier[485,489] name="JSON"
          property: Identifier[490,499] name="stringify"
        arguments: Identifier[500,503] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
({} = 0);
({} = []);
({} = false);
({} = "");
({} = function() {});
try {
  ({} = null);
  log.push("wrong: null");
} catch (error) {
  log.push(error.name);
}
try {
  ({} = void 0);
  log.push("wrong: undefined");
} catch (error) {
  log.push(error.name);
}
({} = (log.push("effect"), {}));
({} = [log.push("element")]);
log.push(({} = 1));
console.log(JSON.stringify(log));
```

## prints {"mode":"minify"}: code

```
var log=[];({}=0);({}=[]);({}=false);({}="");({}=function(){});try{({}=null);log.push("wrong: null")}catch(error){log.push(error.name)}try{({}=void 0);log.push("wrong: undefined")}catch(error){log.push(error.name)}({}=(log.push("effect"),{}));({}=[log.push("element")]);log.push(({}=1));console.log(JSON.stringify(log));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];try{({}=null),log.push("wrong: null")}catch(error){log.push(error.name)}try{({}=void 0),log.push("wrong: undefined")}catch(error){log.push(error.name)}({}=(log.push("effect"),{})),({}=[log.push("element")]),log.push(({}=1)),console.log(JSON.stringify(log));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];try{({}=null),log.push(`wrong: null`)}catch(error){log.push(error.name)}try{({}=void 0),log.push(`wrong: undefined`)}catch(error){log.push(error.name)}({}=(log.push(`effect`),{})),({}=[log.push(`element`)]),log.push(({}=1)),console.log(JSON.stringify(log));
```

## prints {"mode":"copy"}: code

```
var log = [];
// Taking apart a value that is neither `null` nor `undefined` runs nothing.
({} = 0);
({} = []);
({} = false);
({} = "");
({} = function () {});
// These throw, or run what they take apart.
try {
	({} = null);
	log.push("wrong: null");
} catch (error) {
	log.push(error.name);
}
try {
	({} = void 0);
	log.push("wrong: undefined");
} catch (error) {
	log.push(error.name);
}
({} = (log.push("effect"), {}));
({} = [log.push("element")]);
log.push(({} = 1));
console.log(JSON.stringify(log));

```
