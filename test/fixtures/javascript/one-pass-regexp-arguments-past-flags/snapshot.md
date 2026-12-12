## tokenizes: tokens

```
comment[0,75|2,75|0,2]// comment[76,118|78,118|76,78]// function[119,127] name[128,131] ([131,132] name[132,137] )[137,138] {[139,140] name[142,149] .[149,150] name[150,153] ([153,154] name[154,159] )[159,160] ;[160,161] return[163,169] name[170,175] ;[175,176] }[177,178] new[179,182] name[183,189] ([189,190] string[190,193|191,192]="x" ,[193,194] string[195,198|196,197]="g" ,[198,199] name[200,207] .[207,208] name[208,211] ([211,212] string[212,219|213,218]="extra" )[219,220] )[220,221] ;[221,222] new[223,226] name[227,233] ([233,234] string[234,237|235,236]="y" ,[237,238] string[239,242|240,241]="i" ,[242,243] num[244,245] ,[245,246] num[247,248] )[248,249] ;[249,250] comment[251,296|253,296|251,253]// try[297,300] {[301,302] new[304,307] name[308,314] ([314,315] string[315,318|316,317]="(" ,[318,319] string[320,323|321,322]="g" ,[323,324] name[325,328] ([328,329] string[329,343|330,342]="before throw" )[343,344] )[344,345] ;[345,346] }[347,348] catch[349,354] ([355,356] name[356,361] )[361,362] {[363,364] name[366,373] .[373,374] name[374,377] ([377,378] name[378,383] .[383,384] name[384,388] )[388,389] ;[389,390] }[391,392] var[393,396] name[397,401] =[402,403] new[404,407] name[408,414] ([414,415] string[415,418|416,417]="z" ,[418,419] string[420,423|421,422]="g" ,[423,424] name[425,428] ([428,429] string[429,435|430,434]="kept" )[435,436] )[436,437] ;[437,438] name[439,446] .[446,447] name[447,450] ([450,451] name[451,457] ([457,458] name[458,462] )[462,463] )[463,464] ;[464,465] end=466
```

## parses: tree

```
Program[0,466] sourceType="module"
  body[0]: FunctionDeclaration[119,178]
    id: Identifier[128,131] name="run"
    params: Identifier[132,137] name="label"
    body: BlockStatement[139,178]
      body[0]: ExpressionStatement[142,161]
        expression: CallExpression[142,160]
          callee: MemberExpression[142,153]
            object: Identifier[142,149] name="console"
            property: Identifier[150,153] name="log"
          arguments: Identifier[154,159] name="label"
      body[1]: ReturnStatement[163,176]
        argument: Identifier[170,175] name="label"
  body[1]: ExpressionStatement[179,222]
    expression: NewExpression[179,221]
      callee: Identifier[183,189] name="RegExp"
      arguments[0]: Literal[190,193] value="x" raw="\"x\""
      arguments[1]: Literal[195,198] value="g" raw="\"g\""
      arguments[2]: CallExpression[200,220]
        callee: MemberExpression[200,211]
          object: Identifier[200,207] name="console"
          property: Identifier[208,211] name="log"
        arguments: Literal[212,219] value="extra" raw="\"extra\""
  body[2]: ExpressionStatement[223,250]
    expression: NewExpression[223,249]
      callee: Identifier[227,233] name="RegExp"
      arguments[0]: Literal[234,237] value="y" raw="\"y\""
      arguments[1]: Literal[239,242] value="i" raw="\"i\""
      arguments[2]: Literal[244,245] value=1 raw="1"
      arguments[3]: Literal[247,248] value=2 raw="2"
  body[3]: TryStatement[297,392]
    block: BlockStatement[301,348]
      body: ExpressionStatement[304,346]
        expression: NewExpression[304,345]
          callee: Identifier[308,314] name="RegExp"
          arguments[0]: Literal[315,318] value="(" raw="\"(\""
          arguments[1]: Literal[320,323] value="g" raw="\"g\""
          arguments[2]: CallExpression[325,344]
            callee: Identifier[325,328] name="run"
            arguments: Literal[329,343] value="before throw" raw="\"before throw\""
    handler: CatchClause[349,392]
      param: Identifier[356,361] name="error"
      body: BlockStatement[363,392]
        body: ExpressionStatement[366,390]
          expression: CallExpression[366,389]
            callee: MemberExpression[366,377]
              object: Identifier[366,373] name="console"
              property: Identifier[374,377] name="log"
            arguments: MemberExpression[378,388]
              object: Identifier[378,383] name="error"
              property: Identifier[384,388] name="name"
  body[4]: VariableDeclaration[393,438] kind="var"
    declarations: VariableDeclarator[397,437]
      id: Identifier[397,401] name="kept"
      init: NewExpression[404,437]
        callee: Identifier[408,414] name="RegExp"
        arguments[0]: Literal[415,418] value="z" raw="\"z\""
        arguments[1]: Literal[420,423] value="g" raw="\"g\""
        arguments[2]: CallExpression[425,436]
          callee: Identifier[425,428] name="run"
          arguments: Literal[429,435] value="kept" raw="\"kept\""
  body[5]: ExpressionStatement[439,465]
    expression: CallExpression[439,464]
      callee: MemberExpression[439,450]
        object: Identifier[439,446] name="console"
        property: Identifier[447,450] name="log"
      arguments: CallExpression[451,463]
        callee: Identifier[451,457] name="String"
        arguments: Identifier[458,462] name="kept"
```

## prints {"mode":"beautify"}: code

```
function run(label) {
  console.log(label);
  return label;
}
new RegExp("x", "g", console.log("extra"));
new RegExp("y", "i", 1, 2);
try {
  new RegExp("(", "g", run("before throw"));
} catch (error) {
  console.log(error.name);
}
var kept = new RegExp("z", "g", run("kept"));
console.log(String(kept));
```

## prints {"mode":"minify"}: code

```
function run(label){console.log(label);return label}new RegExp("x","g",console.log("extra"));new RegExp("y","i",1,2);try{new RegExp("(","g",run("before throw"))}catch(error){console.log(error.name)}var kept=new RegExp("z","g",run("kept"));console.log(String(kept));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function run(label){return console.log(label),label}console.log("extra");try{RegExp("(","g",run("before throw"))}catch(error){console.log(error.name)}var kept=RegExp("z","g",run("kept"));console.log(String(kept));
```

## prints {"mode":"minify","compress":{}}: code

```
function run(e){return console.log(e),e}console.log("extra");try{RegExp("(","g",run("before throw"))}catch(e){console.log(e.name)}var kept=RegExp("z","g",run("kept"));console.log(String(kept));
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
function run(label){return console.log(label),label}console.log("extra");try{RegExp("(","g",run("before throw"))}catch(error){console.log(error.name)}var kept=RegExp("z","g",run("kept"));console.log(String(kept));
```

## prints {"mode":"copy"}: code

```
// `RegExp` evaluates what it is passed past the flags, then ignores it: an
// expression nobody reads runs only that.
function run(label) {
	console.log(label);
	return label;
}
new RegExp("x", "g", console.log("extra"));
new RegExp("y", "i", 1, 2);
// A pattern that throws, or one read, stays.
try {
	new RegExp("(", "g", run("before throw"));
} catch (error) {
	console.log(error.name);
}
var kept = new RegExp("z", "g", run("kept"));
console.log(String(kept));

```
