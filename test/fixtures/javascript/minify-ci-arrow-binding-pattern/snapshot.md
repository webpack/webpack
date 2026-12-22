## tokenizes: tokens

```
var[9,12] name[13,16] =[17,18] ([19,20] [[20,21] ][21,22] )[22,23] =>[24,26] string[27,32|28,31]="foo" ;[32,33] var[42,45] name[46,49] =[50,51] ([52,53] {[53,54] }[54,55] )[55,56] =>[57,59] string[60,65|61,64]="bar" ;[65,66] var[75,78] name[79,91] =[92,93] ([94,95] name[95,98] =[99,100] string[101,110|102,109]="default" )[110,111] =>[112,114] name[115,118] ;[118,119] var[128,131] name[132,151] =[152,153] ([154,155] {[155,156] name[156,159] =[160,161] string[162,171|163,170]="default" ,[171,172] name[173,176] :[176,177] name[178,181] =[182,183] string[184,193|185,192]="default" }[193,194] )[194,195] =>[196,198] name[199,202] ;[202,203] var[212,215] name[216,234] =[235,236] ([237,238] ...[238,241] [[241,242] name[242,245] ][245,246] )[246,247] =>[248,250] name[251,254] ;[254,255] var[264,267] name[268,286] =[287,288] ([289,290] ...[290,293] {[293,294] name[294,297] }[297,298] )[298,299] =>[300,302] name[303,306] ;[306,307] var[316,319] name[320,328] =[329,330] ([331,332] {[332,333] [[334,335] name[335,342] ([342,343] )[343,344] ][344,345] :[345,346] name[347,348] }[349,350] )[350,351] =>[352,354] {[355,356] }[356,357] ;[357,358] var[367,370] name[371,381] =[382,383] ([384,385] [[385,386] ,[386,387] ,[388,389] ...[390,393] name[393,394] ][394,395] =[396,397] [[398,399] num[399,400] ,[400,401] num[402,403] ][403,404] )[404,405] =>[406,408] {[409,410] }[410,411] ;[411,412] var[421,424] name[425,448] =[449,450] ([451,452] {[452,453] name[453,456] ,[456,457] }[457,458] )[458,459] =>[460,462] {[463,464] }[464,465] ;[465,466] var[475,478] name[479,497] =[498,499] ([500,501] ...[501,504] [[504,505] ][505,506] )[506,507] =>[508,510] string[511,516|512,515]="foo" ;[516,517] var[526,529] name[530,549] =[550,551] ([552,553] ...[553,556] {[556,557] }[557,558] )[558,559] =>[560,562] string[563,568|564,567]="foo" ;[568,569] end=574
```

## parses: tree

```
Program[0,574] sourceType="module"
  body[0]: VariableDeclaration[9,33] kind="var"
    declarations: VariableDeclarator[13,32]
      id: Identifier[13,16] name="foo"
      init: ArrowFunctionExpression[19,32] expression
        params: ArrayPattern[20,22]
        body: Literal[27,32] value="foo" raw="\"foo\""
  body[1]: VariableDeclaration[42,66] kind="var"
    declarations: VariableDeclarator[46,65]
      id: Identifier[46,49] name="bar"
      init: ArrowFunctionExpression[52,65] expression
        params: ObjectPattern[53,55]
        body: Literal[60,65] value="bar" raw="\"bar\""
  body[2]: VariableDeclaration[75,119] kind="var"
    declarations: VariableDeclarator[79,118]
      id: Identifier[79,91] name="with_default"
      init: ArrowFunctionExpression[94,118] expression
        params: AssignmentPattern[95,110]
          left: Identifier[95,98] name="foo"
          right: Literal[101,110] value="default" raw="\"default\""
        body: Identifier[115,118] name="foo"
  body[3]: VariableDeclaration[128,203] kind="var"
    declarations: VariableDeclarator[132,202]
      id: Identifier[132,151] name="object_with_default"
      init: ArrowFunctionExpression[154,202] expression
        params: ObjectPattern[155,194]
          properties[0]: Property[156,171] shorthand kind="init"
            key: Identifier[156,159] name="foo"
            value: AssignmentPattern[156,171]
              left: Identifier[156,159] name="foo"
              right: Literal[162,171] value="default" raw="\"default\""
          properties[1]: Property[173,193] kind="init"
            key: Identifier[173,176] name="bar"
            value: AssignmentPattern[178,193]
              left: Identifier[178,181] name="baz"
              right: Literal[184,193] value="default" raw="\"default\""
        body: Identifier[199,202] name="foo"
  body[4]: VariableDeclaration[212,255] kind="var"
    declarations: VariableDeclarator[216,254]
      id: Identifier[216,234] name="array_after_spread"
      init: ArrowFunctionExpression[237,254] expression
        params: RestElement[238,246]
          argument: ArrayPattern[241,246]
            elements: Identifier[242,245] name="foo"
        body: Identifier[251,254] name="foo"
  body[5]: VariableDeclaration[264,307] kind="var"
    declarations: VariableDeclarator[268,306]
      id: Identifier[268,286] name="array_after_spread"
      init: ArrowFunctionExpression[289,306] expression
        params: RestElement[290,298]
          argument: ObjectPattern[293,298]
            properties: Property[294,297] shorthand kind="init"
              key: Identifier[294,297] name="foo"
              value: Identifier[294,297] name="foo"
        body: Identifier[303,306] name="foo"
  body[6]: VariableDeclaration[316,358] kind="var"
    declarations: VariableDeclarator[320,357]
      id: Identifier[320,328] name="computed"
      init: ArrowFunctionExpression[331,357]
        params: ObjectPattern[332,350]
          properties: Property[334,348] computed kind="init"
            key: CallExpression[335,344]
              callee: Identifier[335,342] name="compute"
            value: Identifier[347,348] name="x"
        body: BlockStatement[355,357]
  body[7]: VariableDeclaration[367,412] kind="var"
    declarations: VariableDeclarator[371,411]
      id: Identifier[371,381] name="array_hole"
      init: ArrowFunctionExpression[384,411]
        params: AssignmentPattern[385,404]
          left: ArrayPattern[385,395]
            elements[0]: null
            elements[1]: null
            elements[2]: RestElement[390,394]
              argument: Identifier[393,394] name="x"
          right: ArrayExpression[398,404]
            elements[0]: Literal[399,400] value=1 raw="1"
            elements[1]: Literal[402,403] value=2 raw="2"
        body: BlockStatement[409,411]
  body[8]: VariableDeclaration[421,466] kind="var"
    declarations: VariableDeclarator[425,465]
      id: Identifier[425,448] name="object_trailing_elision"
      init: ArrowFunctionExpression[451,465]
        params: ObjectPattern[452,458]
          properties: Property[453,456] shorthand kind="init"
            key: Identifier[453,456] name="foo"
            value: Identifier[453,456] name="foo"
        body: BlockStatement[463,465]
  body[9]: VariableDeclaration[475,517] kind="var"
    declarations: VariableDeclarator[479,516]
      id: Identifier[479,497] name="spread_empty_array"
      init: ArrowFunctionExpression[500,516] expression
        params: RestElement[501,506]
          argument: ArrayPattern[504,506]
        body: Literal[511,516] value="foo" raw="\"foo\""
  body[10]: VariableDeclaration[526,569] kind="var"
    declarations: VariableDeclarator[530,568]
      id: Identifier[530,549] name="spread_empty_object"
      init: ArrowFunctionExpression[552,568] expression
        params: RestElement[553,558]
          argument: ObjectPattern[556,558]
        body: Literal[563,568] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
var foo = ([]) => "foo";
var bar = ({}) => "bar";
var with_default = (foo = "default") => foo;
var object_with_default = ({ foo = "default", bar: baz = "default" }) => foo;
var array_after_spread = (...[foo]) => foo;
var array_after_spread = (...{ foo }) => foo;
var computed = ({ [compute()]: x }) => {};
var array_hole = ([, , ...x] = [1, 2]) => {};
var object_trailing_elision = ({ foo }) => {};
var spread_empty_array = (...[]) => "foo";
var spread_empty_object = (...{}) => "foo";
```

## prints {"mode":"minify"}: code

```
var foo=([])=>"foo";var bar=({})=>"bar";var with_default=(foo="default")=>foo;var object_with_default=({foo="default",bar:baz="default"})=>foo;var array_after_spread=(...[foo])=>foo;var array_after_spread=(...{foo})=>foo;var computed=({[compute()]:x})=>{};var array_hole=([,,...x]=[1,2])=>{};var object_trailing_elision=({foo})=>{};var spread_empty_array=(...[])=>"foo";var spread_empty_object=(...{})=>"foo";
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
var foo=([])=>`foo`,bar=({})=>`bar`,with_default=(a=`default`)=>a,object_with_default=({foo:a=`default`,bar=`default`})=>a,array_after_spread=(...[a])=>a,array_after_spread=(...{foo:a})=>a,computed=({[compute()]:a})=>{},array_hole=([,,...a]=[1,2])=>{},object_trailing_elision=({foo})=>{},spread_empty_array=(...[])=>`foo`,spread_empty_object=(...{})=>`foo`;
```

## prints {"mode":"copy"}: code

```

        var foo = ([]) => "foo";
        var bar = ({}) => "bar";
        var with_default = (foo = "default") => foo;
        var object_with_default = ({foo = "default", bar: baz = "default"}) => foo;
        var array_after_spread = (...[foo]) => foo;
        var array_after_spread = (...{foo}) => foo;
        var computed = ({ [compute()]: x }) => {};
        var array_hole = ([, , ...x] = [1, 2]) => {};
        var object_trailing_elision = ({foo,}) => {};
        var spread_empty_array = (...[]) => "foo";
        var spread_empty_object = (...{}) => "foo";
    
```
