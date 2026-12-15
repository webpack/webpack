## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] if[18,20] ([21,22] typeof[22,28] name[29,34] ==/!=/===/!==[35,38] string[39,49|40,48]="function" )[49,50] name[51,58] .[58,59] name[59,62] ([62,63] string[63,70|64,69]="early" )[70,71] ;[71,72] {[74,75] function[78,86] name[87,92] ([92,93] )[93,94] {[95,96] }[96,97] name[100,105] ([105,106] )[106,107] ;[107,108] }[110,111] name[113,120] .[120,121] name[121,124] ([124,125] typeof[125,131] name[132,137] )[137,138] ;[138,139] {[141,142] function[145,153] name[154,160] ([160,161] )[161,162] {[163,164] name[165,172] .[172,173] name[173,176] ([176,177] string[177,185|178,184]="effect" )[185,186] ;[186,187] }[188,189] name[192,198] ([198,199] )[199,200] ;[200,201] }[203,204] {[206,207] function[210,218] name[219,227] ([227,228] )[228,229] {[230,231] }[231,232] name[235,243] ([243,244] name[244,251] .[251,252] name[252,255] ([255,256] string[256,266|257,265]="argument" )[266,267] )[267,268] ;[268,269] }[271,272] {[274,275] function[278,286] name[287,295] ([295,296] name[296,301] =[302,303] name[304,311] .[311,312] name[312,315] ([315,316] string[316,325|317,324]="default" )[325,326] )[326,327] {[328,329] }[329,330] name[333,341] ([341,342] )[342,343] ;[343,344] }[346,347] {[349,350] function[353,361] name[362,367] ([367,368] )[368,369] {[370,371] }[371,372] name[375,381] ([381,382] )[382,383] ;[383,384] }[386,387] }[388,389] name[390,393] ([393,394] )[394,395] ;[395,396] end=397
```

## parses: tree

```
Program[0,397] sourceType="module"
  body[0]: FunctionDeclaration[0,389]
    id: Identifier[9,12] name="run"
    body: BlockStatement[15,389]
      body[0]: IfStatement[18,72]
        test: BinaryExpression[22,49] operator="==="
          left: UnaryExpression[22,34] prefix operator="typeof"
            argument: Identifier[29,34] name="local"
          right: Literal[39,49] value="function" raw="\"function\""
        consequent: ExpressionStatement[51,72]
          expression: CallExpression[51,71]
            callee: MemberExpression[51,62]
              object: Identifier[51,58] name="console"
              property: Identifier[59,62] name="log"
            arguments: Literal[63,70] value="early" raw="\"early\""
      body[1]: BlockStatement[74,111]
        body[0]: FunctionDeclaration[78,97]
          id: Identifier[87,92] name="local"
          body: BlockStatement[95,97]
        body[1]: ExpressionStatement[100,108]
          expression: CallExpression[100,107]
            callee: Identifier[100,105] name="local"
      body[2]: ExpressionStatement[113,139]
        expression: CallExpression[113,138]
          callee: MemberExpression[113,124]
            object: Identifier[113,120] name="console"
            property: Identifier[121,124] name="log"
          arguments: UnaryExpression[125,137] prefix operator="typeof"
            argument: Identifier[132,137] name="local"
      body[3]: BlockStatement[141,204]
        body[0]: FunctionDeclaration[145,189]
          id: Identifier[154,160] name="effect"
          body: BlockStatement[163,189]
            body: ExpressionStatement[165,187]
              expression: CallExpression[165,186]
                callee: MemberExpression[165,176]
                  object: Identifier[165,172] name="console"
                  property: Identifier[173,176] name="log"
                arguments: Literal[177,185] value="effect" raw="\"effect\""
        body[1]: ExpressionStatement[192,201]
          expression: CallExpression[192,200]
            callee: Identifier[192,198] name="effect"
      body[4]: BlockStatement[206,272]
        body[0]: FunctionDeclaration[210,232]
          id: Identifier[219,227] name="argument"
          body: BlockStatement[230,232]
        body[1]: ExpressionStatement[235,269]
          expression: CallExpression[235,268]
            callee: Identifier[235,243] name="argument"
            arguments: CallExpression[244,267]
              callee: MemberExpression[244,255]
                object: Identifier[244,251] name="console"
                property: Identifier[252,255] name="log"
              arguments: Literal[256,266] value="argument" raw="\"argument\""
      body[5]: BlockStatement[274,347]
        body[0]: FunctionDeclaration[278,330]
          id: Identifier[287,295] name="defaults"
          params: AssignmentPattern[296,326]
            left: Identifier[296,301] name="value"
            right: CallExpression[304,326]
              callee: MemberExpression[304,315]
                object: Identifier[304,311] name="console"
                property: Identifier[312,315] name="log"
              arguments: Literal[316,325] value="default" raw="\"default\""
          body: BlockStatement[328,330]
        body[1]: ExpressionStatement[333,344]
          expression: CallExpression[333,343]
            callee: Identifier[333,341] name="defaults"
      body[6]: BlockStatement[349,387]
        body[0]: FunctionDeclaration[353,372]
          id: Identifier[362,367] name="other"
          body: BlockStatement[370,372]
        body[1]: ExpressionStatement[375,384]
          expression: CallExpression[375,383]
            callee: Identifier[375,381] name="effect"
  body[1]: ExpressionStatement[390,396]
    expression: CallExpression[390,395]
      callee: Identifier[390,393] name="run"
```

## prints {"mode":"beautify"}: code

```
function run() {
  if (typeof local === "function") console.log("early");
  {
    function local() {}
    local();
  }
  console.log(typeof local);
  {
    function effect() {
      console.log("effect");
    }
    effect();
  }
  {
    function argument() {}
    argument(console.log("argument"));
  }
  {
    function defaults(value = console.log("default")) {}
    defaults();
  }
  {
    function other() {}
    effect();
  }
}
run();
```

## prints {"mode":"minify"}: code

```
function run(){if(typeof local==="function")console.log("early");{function local(){}local()}console.log(typeof local);{function effect(){console.log("effect")}effect()}{function argument(){}argument(console.log("argument"))}{function defaults(value=console.log("default")){}defaults()}{function other(){}effect()}}run();
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false,"module":false}: code

```
function run(){"function"==typeof local&&console.log("early");{function local(){}}console.log(typeof local);{function effect(){console.log("effect")}effect()}{function argument(){}argument(console.log("argument"))}{function defaults(value=console.log("default")){}defaults()}effect()}run();
```

## prints {"mode":"copy"}: code

```
function run() {
	if (typeof local === "function") console.log("early");
	{
		function local() {}
		local();
	}
	console.log(typeof local);
	{
		function effect() { console.log("effect"); }
		effect();
	}
	{
		function argument() {}
		argument(console.log("argument"));
	}
	{
		function defaults(value = console.log("default")) {}
		defaults();
	}
	{
		function other() {}
		effect();
	}
}
run();

```
