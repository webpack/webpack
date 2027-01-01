## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] class[16,21] name[22,28] {[29,30] name[33,39] ([39,40] )[40,41] {[42,43] var[47,50] name[51,55] =[56,57] name[58,64] ;[64,65] name[69,76] .[76,77] name[77,80] ([80,81] string[81,91|82,90]="rendered" )[91,92] ;[92,93] }[96,97] }[99,100] name[102,112] ([112,113] function[113,121] ([122,123] )[123,124] {[125,126] new[127,130] name[131,137] ([137,138] )[138,139] .[139,140] name[140,146] ([146,147] )[147,148] ;[148,149] }[150,151] ,[151,152] num[153,154] )[154,155] ;[155,156] }[157,158] )[158,159] ([159,160] )[160,161] ;[161,162] try[163,166] {[167,168] class[170,175] name[176,184] extends[185,192] ([193,194] function[194,202] ([203,204] )[204,205] {[206,207] return[208,214] name[215,223] ;[223,224] }[225,226] )[226,227] ([227,228] )[228,229] {[230,231] name[232,238] ([238,239] )[239,240] {[241,242] }[242,243] }[244,245] }[246,247] catch[248,253] ([254,255] name[255,260] )[260,261] {[262,263] name[264,271] .[271,272] name[272,275] ([275,276] name[276,281] .[281,282] name[282,286] )[286,287] ;[287,288] }[289,290] try[291,294] {[295,296] class[298,303] name[304,307] {[308,309] [[310,311] ([311,312] function[312,320] ([321,322] )[322,323] {[324,325] return[326,332] name[333,336] ;[336,337] }[338,339] )[339,340] ([340,341] )[341,342] ][342,343] ([343,344] )[344,345] {[346,347] }[347,348] name[349,355] ([355,356] )[356,357] {[358,359] }[359,360] }[361,362] }[363,364] catch[365,370] ([371,372] name[372,377] )[377,378] {[379,380] name[381,388] .[388,389] name[389,392] ([392,393] name[393,398] .[398,399] name[399,403] )[403,404] ;[404,405] }[406,407] class[408,413] name[414,421] {[422,423] name[424,428] ([428,429] )[429,430] {[431,432] var[433,436] name[437,441] =[442,443] name[444,451] ;[451,452] return[453,459] name[460,464] ;[464,465] }[466,467] }[468,469] var[470,473] name[474,482] =[483,484] name[485,492] ;[492,493] name[494,501] =[502,503] null[504,508] ;[508,509] name[510,517] .[517,518] name[518,521] ([521,522] new[522,525] name[526,534] ([534,535] )[535,536] .[536,537] name[537,541] ([541,542] )[542,543] ==/!=/===/!==[544,547] name[548,556] )[556,557] ;[557,558] end=559
```

## parses: tree

```
Program[0,559] sourceType="module"
  body[0]: ExpressionStatement[0,162]
    expression: CallExpression[0,161]
      callee: FunctionExpression[1,158]
        body: BlockStatement[13,158]
          body[0]: ClassDeclaration[16,100]
            id: Identifier[22,28] name="Widget"
            body: ClassBody[29,100]
              body: MethodDefinition[33,97] kind="method"
                key: Identifier[33,39] name="render"
                value: FunctionExpression[39,97]
                  body: BlockStatement[42,97]
                    body[0]: VariableDeclaration[47,65] kind="var"
                      declarations: VariableDeclarator[51,64]
                        id: Identifier[51,55] name="self"
                        init: Identifier[58,64] name="Widget"
                    body[1]: ExpressionStatement[69,93]
                      expression: CallExpression[69,92]
                        callee: MemberExpression[69,80]
                          object: Identifier[69,76] name="console"
                          property: Identifier[77,80] name="log"
                        arguments: Literal[81,91] value="rendered" raw="\"rendered\""
          body[1]: ExpressionStatement[102,156]
            expression: CallExpression[102,155]
              callee: Identifier[102,112] name="setTimeout"
              arguments[0]: FunctionExpression[113,151]
                body: BlockStatement[125,151]
                  body: ExpressionStatement[127,149]
                    expression: CallExpression[127,148]
                      callee: MemberExpression[127,146]
                        object: NewExpression[127,139]
                          callee: Identifier[131,137] name="Widget"
                        property: Identifier[140,146] name="render"
              arguments[1]: Literal[153,154] value=0 raw="0"
  body[1]: TryStatement[163,290]
    block: BlockStatement[167,247]
      body: ClassDeclaration[170,245]
        id: Identifier[176,184] name="Heritage"
        superClass: CallExpression[193,229]
          callee: FunctionExpression[194,226]
            body: BlockStatement[206,226]
              body: ReturnStatement[208,224]
                argument: Identifier[215,223] name="Heritage"
        body: ClassBody[230,245]
          body: MethodDefinition[232,243] kind="method"
            key: Identifier[232,238] name="method"
            value: FunctionExpression[238,243]
              body: BlockStatement[241,243]
    handler: CatchClause[248,290]
      param: Identifier[255,260] name="error"
      body: BlockStatement[262,290]
        body: ExpressionStatement[264,288]
          expression: CallExpression[264,287]
            callee: MemberExpression[264,275]
              object: Identifier[264,271] name="console"
              property: Identifier[272,275] name="log"
            arguments: MemberExpression[276,286]
              object: Identifier[276,281] name="error"
              property: Identifier[282,286] name="name"
  body[2]: TryStatement[291,407]
    block: BlockStatement[295,364]
      body: ClassDeclaration[298,362]
        id: Identifier[304,307] name="Key"
        body: ClassBody[308,362]
          body[0]: MethodDefinition[310,348] computed kind="method"
            key: CallExpression[311,342]
              callee: FunctionExpression[312,339]
                body: BlockStatement[324,339]
                  body: ReturnStatement[326,337]
                    argument: Identifier[333,336] name="Key"
            value: FunctionExpression[343,348]
              body: BlockStatement[346,348]
          body[1]: MethodDefinition[349,360] kind="method"
            key: Identifier[349,355] name="method"
            value: FunctionExpression[355,360]
              body: BlockStatement[358,360]
    handler: CatchClause[365,407]
      param: Identifier[372,377] name="error"
      body: BlockStatement[379,407]
        body: ExpressionStatement[381,405]
          expression: CallExpression[381,404]
            callee: MemberExpression[381,392]
              object: Identifier[381,388] name="console"
              property: Identifier[389,392] name="log"
            arguments: MemberExpression[393,403]
              object: Identifier[393,398] name="error"
              property: Identifier[399,403] name="name"
  body[3]: ClassDeclaration[408,469]
    id: Identifier[414,421] name="Changed"
    body: ClassBody[422,469]
      body: MethodDefinition[424,467] kind="method"
        key: Identifier[424,428] name="read"
        value: FunctionExpression[428,467]
          body: BlockStatement[431,467]
            body[0]: VariableDeclaration[433,452] kind="var"
              declarations: VariableDeclarator[437,451]
                id: Identifier[437,441] name="self"
                init: Identifier[444,451] name="Changed"
            body[1]: ReturnStatement[453,465]
              argument: Identifier[460,464] name="self"
  body[4]: VariableDeclaration[470,493] kind="var"
    declarations: VariableDeclarator[474,492]
      id: Identifier[474,482] name="Original"
      init: Identifier[485,492] name="Changed"
  body[5]: ExpressionStatement[494,509]
    expression: AssignmentExpression[494,508] operator="="
      left: Identifier[494,501] name="Changed"
      right: Literal[504,508] raw="null"
  body[6]: ExpressionStatement[510,558]
    expression: CallExpression[510,557]
      callee: MemberExpression[510,521]
        object: Identifier[510,517] name="console"
        property: Identifier[518,521] name="log"
      arguments: BinaryExpression[522,556] operator="==="
        left: CallExpression[522,543]
          callee: MemberExpression[522,541]
            object: NewExpression[522,536]
              callee: Identifier[526,534] name="Original"
            property: Identifier[537,541] name="read"
        right: Identifier[548,556] name="Original"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    class Widget {
      render() {
        var self = Widget;
        console.log("rendered");
      }
    }
    setTimeout(
      function () {
        (new Widget()).render();
      },
      0
    );
  }
)();
try {
  class Heritage extends(
    function () {
      return Heritage;
    }()
  ){
    method() {}
  }
} catch (error) {
  console.log(error.name);
}
try {
  class Key {
    [
      function () {
        return Key;
      }()
    ]() {}
    method() {}
  }
} catch (error) {
  console.log(error.name);
}
class Changed {
  read() {
    var self = Changed;
    return self;
  }
}
var Original = Changed;
Changed = null;
console.log((new Original()).read() === Original);
```

## prints {"mode":"minify"}: code

```
(function(){class Widget{render(){var self=Widget;console.log("rendered")}}setTimeout(function(){(new Widget).render()},0)})();try{class Heritage extends(function(){return Heritage}()){method(){}}}catch(error){console.log(error.name)}try{class Key{[function(){return Key}()](){}method(){}}}catch(error){console.log(error.name)}class Changed{read(){var self=Changed;return self}}var Original=Changed;Changed=null;console.log((new Original).read()===Original);
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020,"pure_conversions":false},"mangle":false}: code

```
{class Widget{render(){console.log(`rendered`)}}setTimeout(function(){(new Widget).render()},0)}try{class Heritage extends Heritage{method(){}}}catch(error){console.log(error.name)}try{class Key{[Key](){}method(){}}}catch(error){console.log(error.name)}class Changed{read(){return Changed}}var Original=Changed;Changed=null,console.log((new Original).read()===Original);
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020,"pure_conversions":false},"mangle":true}: code

```
{class n{render(){console.log(`rendered`)}}setTimeout(function(){(new n).render()},0)}try{class n extends n{method(){}}}catch(n){console.log(n.name)}try{class n{[n](){}method(){}}}catch(n){console.log(n.name)}class Changed{read(){return Changed}}var Original=Changed;Changed=null,console.log((new Original).read()===Original);
```

## prints {"mode":"minify","ecma":2020,"compress":{"ecma":2020,"unused":false},"mangle":false}: code

```
{class Widget{render(){var self=Widget;console.log(`rendered`)}}setTimeout(function(){(new Widget).render()},0)}try{class Heritage extends Heritage{method(){}}}catch(error){console.log(error.name)}try{class Key{[Key](){}method(){}}}catch(error){console.log(error.name)}class Changed{read(){var self=Changed;return self}}var Original=Changed;Changed=null,console.log((new Original).read()===Original);
```

## prints {"mode":"minify","ecma":2020,"compress":false,"mangle":false}: code

```
(function(){class Widget{render(){var self=Widget;console.log("rendered")}}setTimeout(function(){(new Widget).render()},0)})();try{class Heritage extends(function(){return Heritage}()){method(){}}}catch(error){console.log(error.name)}try{class Key{[function(){return Key}()](){}method(){}}}catch(error){console.log(error.name)}class Changed{read(){var self=Changed;return self}}var Original=Changed;Changed=null;console.log((new Original).read()===Original);
```

## prints {"mode":"copy"}: code

```
(function () {
	class Widget {
		render() {
			var self = Widget;
			console.log("rendered");
		}
	}
	setTimeout(function () { new Widget().render(); }, 0);
})();
try {
	class Heritage extends (function () { return Heritage; })() { method() {} }
} catch (error) { console.log(error.name); }
try {
	class Key { [(function () { return Key; })()]() {} method() {} }
} catch (error) { console.log(error.name); }
class Changed { read() { var self = Changed; return self; } }
var Original = Changed;
Changed = null;
console.log(new Original().read() === Original);

```
