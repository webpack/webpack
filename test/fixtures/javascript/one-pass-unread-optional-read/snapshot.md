## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] name[38,41] .[41,42] name[42,46] ([46,47] string[47,53|48,52]="make" )[53,54] ;[54,55] return[57,63] name[64,69] ;[69,70] }[71,72] name[73,77] ([77,78] null[78,82] )[82,83] ?.[83,85] name[85,91] ;[91,92] name[93,97] ([97,98] {[98,99] }[99,100] )[100,101] ?.[101,103] name[103,109] ?.[109,111] name[111,117] ;[117,118] name[119,123] ([123,124] {[124,125] name[126,132] :[132,133] {[134,135] }[135,136] }[137,138] )[138,139] ?.[139,141] name[141,147] .[147,148] name[148,152] ;[152,153] name[154,158] ([158,159] void[159,163] num[164,165] )[165,166] ?.[166,168] [[168,169] name[169,173] ([173,174] string[174,179|175,178]="key" )[179,180] ][180,181] ;[181,182] name[183,187] ([187,188] {[188,189] }[189,190] )[190,191] ?.[191,193] [[193,194] string[194,203|195,202]="literal" ][203,204] ;[204,205] try[206,209] {[210,211] name[213,217] ([217,218] {[218,219] }[219,220] )[220,221] ?.[221,223] name[223,229] .[229,230] name[230,236] ;[236,237] }[238,239] catch[240,245] ([246,247] name[247,248] )[248,249] {[250,251] name[253,256] .[256,257] name[257,261] ([261,262] name[262,263] .[263,264] name[264,268] )[268,269] ;[269,270] }[271,272] var[273,276] name[277,284] =[285,286] {[287,288] name[290,293] name[294,300] ([300,301] )[301,302] {[303,304] name[307,310] .[310,311] name[311,315] ([315,316] string[316,324|317,323]="getter" )[324,325] ;[325,326] return[329,335] num[336,337] ;[337,338] }[340,341] }[342,343] ;[343,344] ([345,346] {[346,347] name[349,352] name[353,359] ([359,360] )[360,361] {[362,363] name[366,369] .[369,370] name[370,374] ([374,375] string[375,391|376,390]="literal getter" )[391,392] ;[392,393] }[395,396] }[397,398] )[398,399] ?.[399,401] name[401,407] ;[407,408] ([409,410] function[410,418] ([419,420] )[420,421] {[422,423] return[425,431] name[432,436] ([436,437] name[437,444] )[444,445] ;[445,446] }[447,448] )[448,449] ([449,450] )[450,451] ?.[451,453] name[453,463] ;[463,464] ([465,466] {[466,467] name[468,469] :[469,470] name[471,475] ([475,476] num[476,477] )[477,478] }[479,480] )[480,481] ?.[481,483] name[483,484] ;[484,485] var[486,489] name[490,494] =[495,496] name[497,501] ([501,502] {[502,503] name[504,505] :[505,506] num[507,508] }[509,510] )[510,511] ?.[511,513] name[513,514] ;[514,515] name[516,523] .[523,524] name[524,527] ([527,528] name[528,531] .[531,532] name[532,536] ([536,537] )[537,538] ,[538,539] name[540,544] )[544,545] ;[545,546] end=547
```

## parses: tree

```
Program[0,547] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,72]
    id: Identifier[23,27] name="make"
    params: Identifier[28,33] name="value"
    body: BlockStatement[35,72]
      body[0]: ExpressionStatement[38,55]
        expression: CallExpression[38,54]
          callee: MemberExpression[38,46]
            object: Identifier[38,41] name="log"
            property: Identifier[42,46] name="push"
          arguments: Literal[47,53] value="make" raw="\"make\""
      body[1]: ReturnStatement[57,70]
        argument: Identifier[64,69] name="value"
  body[2]: ExpressionStatement[73,92]
    expression: ChainExpression[73,91]
      expression: MemberExpression[73,91] optional
        object: CallExpression[73,83]
          callee: Identifier[73,77] name="make"
          arguments: Literal[78,82] raw="null"
        property: Identifier[85,91] name="unused"
  body[3]: ExpressionStatement[93,118]
    expression: ChainExpression[93,117]
      expression: MemberExpression[93,117] optional
        object: MemberExpression[93,109] optional
          object: CallExpression[93,101]
            callee: Identifier[93,97] name="make"
            arguments: ObjectExpression[98,100]
          property: Identifier[103,109] name="unused"
        property: Identifier[111,117] name="deeper"
  body[4]: ExpressionStatement[119,153]
    expression: ChainExpression[119,152]
      expression: MemberExpression[119,152]
        object: MemberExpression[119,147] optional
          object: CallExpression[119,139]
            callee: Identifier[119,123] name="make"
            arguments: ObjectExpression[124,138]
              properties: Property[126,136] kind="init"
                key: Identifier[126,132] name="unused"
                value: ObjectExpression[134,136]
          property: Identifier[141,147] name="unused"
        property: Identifier[148,152] name="kept"
  body[5]: ExpressionStatement[154,182]
    expression: ChainExpression[154,181]
      expression: MemberExpression[154,181] computed optional
        object: CallExpression[154,166]
          callee: Identifier[154,158] name="make"
          arguments: UnaryExpression[159,165] prefix operator="void"
            argument: Literal[164,165] value=0 raw="0"
        property: CallExpression[169,180]
          callee: Identifier[169,173] name="make"
          arguments: Literal[174,179] value="key" raw="\"key\""
  body[6]: ExpressionStatement[183,205]
    expression: ChainExpression[183,204]
      expression: MemberExpression[183,204] computed optional
        object: CallExpression[183,191]
          callee: Identifier[183,187] name="make"
          arguments: ObjectExpression[188,190]
        property: Literal[194,203] value="literal" raw="\"literal\""
  body[7]: TryStatement[206,272]
    block: BlockStatement[210,239]
      body: ExpressionStatement[213,237]
        expression: ChainExpression[213,236]
          expression: MemberExpression[213,236]
            object: MemberExpression[213,229] optional
              object: CallExpression[213,221]
                callee: Identifier[213,217] name="make"
                arguments: ObjectExpression[218,220]
              property: Identifier[223,229] name="unused"
            property: Identifier[230,236] name="throws"
    handler: CatchClause[240,272]
      param: Identifier[247,248] name="e"
      body: BlockStatement[250,272]
        body: ExpressionStatement[253,270]
          expression: CallExpression[253,269]
            callee: MemberExpression[253,261]
              object: Identifier[253,256] name="log"
              property: Identifier[257,261] name="push"
            arguments: MemberExpression[262,268]
              object: Identifier[262,263] name="e"
              property: Identifier[264,268] name="name"
  body[8]: VariableDeclaration[273,344] kind="var"
    declarations: VariableDeclarator[277,343]
      id: Identifier[277,284] name="literal"
      init: ObjectExpression[287,343]
        properties: Property[290,341] kind="get"
          key: Identifier[294,300] name="unused"
          value: FunctionExpression[300,341]
            body: BlockStatement[303,341]
              body[0]: ExpressionStatement[307,326]
                expression: CallExpression[307,325]
                  callee: MemberExpression[307,315]
                    object: Identifier[307,310] name="log"
                    property: Identifier[311,315] name="push"
                  arguments: Literal[316,324] value="getter" raw="\"getter\""
              body[1]: ReturnStatement[329,338]
                argument: Literal[336,337] value=1 raw="1"
  body[9]: ExpressionStatement[345,408]
    expression: ChainExpression[345,407]
      expression: MemberExpression[345,407] optional
        object: ObjectExpression[346,398]
          properties: Property[349,396] kind="get"
            key: Identifier[353,359] name="unused"
            value: FunctionExpression[359,396]
              body: BlockStatement[362,396]
                body: ExpressionStatement[366,393]
                  expression: CallExpression[366,392]
                    callee: MemberExpression[366,374]
                      object: Identifier[366,369] name="log"
                      property: Identifier[370,374] name="push"
                    arguments: Literal[375,391] value="literal getter" raw="\"literal getter\""
        property: Identifier[401,407] name="unused"
  body[10]: ExpressionStatement[409,464]
    expression: ChainExpression[409,463]
      expression: MemberExpression[409,463] optional
        object: CallExpression[409,451]
          callee: FunctionExpression[410,448]
            body: BlockStatement[422,448]
              body: ReturnStatement[425,446]
                argument: CallExpression[432,445]
                  callee: Identifier[432,436] name="make"
                  arguments: Identifier[437,444] name="literal"
        property: Identifier[453,463] name="notAGetter"
  body[11]: ExpressionStatement[465,485]
    expression: ChainExpression[465,484]
      expression: MemberExpression[465,484] optional
        object: ObjectExpression[466,480]
          properties: Property[468,478] kind="init"
            key: Identifier[468,469] name="a"
            value: CallExpression[471,478]
              callee: Identifier[471,475] name="make"
              arguments: Literal[476,477] value=1 raw="1"
        property: Identifier[483,484] name="b"
  body[12]: VariableDeclaration[486,515] kind="var"
    declarations: VariableDeclarator[490,514]
      id: Identifier[490,494] name="read"
      init: ChainExpression[497,514]
        expression: MemberExpression[497,514] optional
          object: CallExpression[497,511]
            callee: Identifier[497,501] name="make"
            arguments: ObjectExpression[502,510]
              properties: Property[504,508] kind="init"
                key: Identifier[504,505] name="a"
                value: Literal[507,508] value=1 raw="1"
          property: Identifier[513,514] name="a"
  body[13]: ExpressionStatement[516,546]
    expression: CallExpression[516,545]
      callee: MemberExpression[516,527]
        object: Identifier[516,523] name="console"
        property: Identifier[524,527] name="log"
      arguments[0]: CallExpression[528,538]
        callee: MemberExpression[528,536]
          object: Identifier[528,531] name="log"
          property: Identifier[532,536] name="join"
      arguments[1]: Identifier[540,544] name="read"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function make(value) {
  log.push("make");
  return value;
}
make(null)?.unused;
make({})?.unused?.deeper;
make({ unused: {} })?.unused.kept;
make(void 0)?.[make("key")];
make({})?.["literal"];
try {
  make({})?.unused.throws;
} catch (e) {
  log.push(e.name);
}
var literal =
  {
    get unused() {
      log.push("getter");
      return 1;
    }
  };
(
  {
    get unused() {
      log.push("literal getter");
    }
  }
)?.unused;
(
  function() {
    return make(literal);
  }
)()
  ?.notAGetter;
({ a: make(1) })?.b;
var read = make({ a: 1 })?.a;
console.log(log.join(), read);
```

## prints {"mode":"minify"}: code

```
var log=[];function make(value){log.push("make");return value}make(null)?.unused;make({})?.unused?.deeper;make({unused:{}})?.unused.kept;make(void 0)?.[make("key")];make({})?.["literal"];try{make({})?.unused.throws}catch(e){log.push(e.name)}var literal={get unused(){log.push("getter");return 1}};({get unused(){log.push("literal getter")}})?.unused;(function(){return make(literal)})()?.notAGetter;({a:make(1)})?.b;var read=make({a:1})?.a;console.log(log.join(),read);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[];function make(value){return log.push("make"),value}make(null),make({}),make({unused:{}})?.unused.kept,make(void 0)?.[make("key")],make({});try{make({})?.unused.throws}catch(e){log.push(e.name)}var literal={get unused(){return log.push("getter"),1}};({get unused(){log.push("literal getter")}}).unused;make(literal)?.notAGetter,{a:make(1)}.b;var read=make({a:1})?.a;console.log(log.join(),read);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function make(value){return log.push("make"),value}make(null),make({}),make({unused:{}})?.unused.kept,make(void 0)?.[make("key")],make({});try{make({})?.unused.throws}catch(e){log.push(e.name)}var literal={get unused(){return log.push("getter"),1}};({get unused(){log.push("literal getter")}}).unused;make(literal)?.notAGetter,{a:make(1)}.b;var read=make({a:1})?.a;console.log(log.join(),read);
```

## prints {"mode":"copy"}: code

```
var log = [];
function make(value) {
	log.push("make");
	return value;
}
make(null)?.unused;
make({})?.unused?.deeper;
make({ unused: {} })?.unused.kept;
make(void 0)?.[make("key")];
make({})?.["literal"];
try {
	make({})?.unused.throws;
} catch (e) {
	log.push(e.name);
}
var literal = {
	get unused() {
		log.push("getter");
		return 1;
	}
};
({
	get unused() {
		log.push("literal getter");
	}
})?.unused;
(function () {
	return make(literal);
})()?.notAGetter;
({ a: make(1) })?.b;
var read = make({ a: 1 })?.a;
console.log(log.join(), read);

```
