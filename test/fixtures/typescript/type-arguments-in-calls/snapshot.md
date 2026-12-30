## blanks: code

```
const state = useState        ("");
const map = new Map                  ();
const set = new Set        ;
const tagged = tag        `text`;
const instantiated = generic        ;
const optionalCall = maybe?.method        ();
const optionalDirect = maybe?.        ();
const nested = outer                      ();
const comparison = a < b > c;
const lessAndGreater = a < b || c > d;
const compareCall = f   (x) < 1;
const notTypeArguments = b<c>-d;
const lineBreak = f   
(1);

```

## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] name[14,22] ([30,31] string[31,33|32,32]="" )[33,34] ;[34,35] const[36,41] name[42,45] =[46,47] new[48,51] name[52,55] ([73,74] )[74,75] ;[75,76] const[77,82] name[83,86] =[87,88] new[89,92] name[93,96] ;[104,105] const[106,111] name[112,118] =[119,120] name[121,124] `[132,133] template[133,137] `[137,138] ;[138,139] const[140,145] name[146,158] =[159,160] name[161,168] ;[176,177] const[178,183] name[184,196] =[197,198] name[199,204] ?.[204,206] name[206,212] ([220,221] )[221,222] ;[222,223] const[224,229] name[230,244] =[245,246] name[247,252] ?.[252,254] ([262,263] )[263,264] ;[264,265] const[266,271] name[272,278] =[279,280] name[281,286] ([308,309] )[309,310] ;[310,311] const[312,317] name[318,328] =[329,330] name[331,332] </>/<=/>=[333,334] name[335,336] </>/<=/>=[337,338] name[339,340] ;[340,341] const[342,347] name[348,362] =[363,364] name[365,366] </>/<=/>=[367,368] name[369,370] ||[371,373] name[374,375] </>/<=/>=[376,377] name[378,379] ;[379,380] const[381,386] name[387,398] =[399,400] name[401,402] ([405,406] name[406,407] )[407,408] </>/<=/>=[409,410] num[411,412] ;[412,413] const[414,419] name[420,436] =[437,438] name[439,440] </>/<=/>=[440,441] name[441,442] </>/<=/>=[442,443] +/-[443,444] name[444,445] ;[445,446] const[447,452] name[453,462] =[463,464] name[465,466] ([470,471] num[471,472] )[472,473] ;[473,474] end=475
```

## parses: tree

```
Program[0,475] sourceType="module"
  body[0]: VariableDeclaration[0,35] kind="const"
    declarations: VariableDeclarator[6,34]
      id: Identifier[6,11] name="state"
      init: CallExpression[14,34]
        callee: Identifier[14,22] name="useState"
        arguments: Literal[31,33] raw="\"\""
  body[1]: VariableDeclaration[36,76] kind="const"
    declarations: VariableDeclarator[42,75]
      id: Identifier[42,45] name="map"
      init: NewExpression[48,75]
        callee: Identifier[52,55] name="Map"
  body[2]: VariableDeclaration[77,105] kind="const"
    declarations: VariableDeclarator[83,96]
      id: Identifier[83,86] name="set"
      init: NewExpression[89,96]
        callee: Identifier[93,96] name="Set"
  body[3]: VariableDeclaration[106,139] kind="const"
    declarations: VariableDeclarator[112,138]
      id: Identifier[112,118] name="tagged"
      init: TaggedTemplateExpression[121,138]
        tag: Identifier[121,124] name="tag"
        quasi: TemplateLiteral[132,138]
          quasis: TemplateElement[133,137] value={"raw":"text","cooked":"text"} tail
  body[4]: VariableDeclaration[140,177] kind="const"
    declarations: VariableDeclarator[146,168]
      id: Identifier[146,158] name="instantiated"
      init: Identifier[161,168] name="generic"
  body[5]: VariableDeclaration[178,223] kind="const"
    declarations: VariableDeclarator[184,222]
      id: Identifier[184,196] name="optionalCall"
      init: ChainExpression[199,222]
        expression: CallExpression[199,222]
          callee: MemberExpression[199,212] optional
            object: Identifier[199,204] name="maybe"
            property: Identifier[206,212] name="method"
  body[6]: VariableDeclaration[224,265] kind="const"
    declarations: VariableDeclarator[230,264]
      id: Identifier[230,244] name="optionalDirect"
      init: ChainExpression[247,264]
        expression: CallExpression[247,264] optional
          callee: Identifier[247,252] name="maybe"
  body[7]: VariableDeclaration[266,311] kind="const"
    declarations: VariableDeclarator[272,310]
      id: Identifier[272,278] name="nested"
      init: CallExpression[281,310]
        callee: Identifier[281,286] name="outer"
  body[8]: VariableDeclaration[312,341] kind="const"
    declarations: VariableDeclarator[318,340]
      id: Identifier[318,328] name="comparison"
      init: BinaryExpression[331,340] operator=">"
        left: BinaryExpression[331,336] operator="<"
          left: Identifier[331,332] name="a"
          right: Identifier[335,336] name="b"
        right: Identifier[339,340] name="c"
  body[9]: VariableDeclaration[342,380] kind="const"
    declarations: VariableDeclarator[348,379]
      id: Identifier[348,362] name="lessAndGreater"
      init: LogicalExpression[365,379] operator="||"
        left: BinaryExpression[365,370] operator="<"
          left: Identifier[365,366] name="a"
          right: Identifier[369,370] name="b"
        right: BinaryExpression[374,379] operator=">"
          left: Identifier[374,375] name="c"
          right: Identifier[378,379] name="d"
  body[10]: VariableDeclaration[381,413] kind="const"
    declarations: VariableDeclarator[387,412]
      id: Identifier[387,398] name="compareCall"
      init: BinaryExpression[401,412] operator="<"
        left: CallExpression[401,408]
          callee: Identifier[401,402] name="f"
          arguments: Identifier[406,407] name="x"
        right: Literal[411,412] value=1 raw="1"
  body[11]: VariableDeclaration[414,446] kind="const"
    declarations: VariableDeclarator[420,445]
      id: Identifier[420,436] name="notTypeArguments"
      init: BinaryExpression[439,445] operator=">"
        left: BinaryExpression[439,442] operator="<"
          left: Identifier[439,440] name="b"
          right: Identifier[441,442] name="c"
        right: UnaryExpression[443,445] prefix operator="-"
          argument: Identifier[444,445] name="d"
  body[12]: VariableDeclaration[447,474] kind="const"
    declarations: VariableDeclarator[453,473]
      id: Identifier[453,462] name="lineBreak"
      init: CallExpression[465,473]
        callee: Identifier[465,466] name="f"
        arguments: Literal[471,472] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const state = useState("");
const map = new Map();
const set = new Set();
const tagged = tag`text`;
const instantiated = generic;
const optionalCall = maybe?.method();
const optionalDirect = maybe?.();
const nested = outer();
const comparison = a < b > c;
const lessAndGreater = a < b || c > d;
const compareCall = f(x) < 1;
const notTypeArguments = b < c > -d;
const lineBreak = f(1);
```

## prints {"mode":"minify"}: code

```
const state=useState("");const map=new Map;const set=new Set;const tagged=tag`text`;const instantiated=generic;const optionalCall=maybe?.method();const optionalDirect=maybe?.();const nested=outer();const comparison=a<b>c;const lessAndGreater=a<b||c>d;const compareCall=f(x)<1;const notTypeArguments=b<c>-d;const lineBreak=f(1);
```

## prints {"mode":"copy"}: code

```
const state = useState        ("");
const map = new Map                  ();
const set = new Set        ;
const tagged = tag        `text`;
const instantiated = generic        ;
const optionalCall = maybe?.method        ();
const optionalDirect = maybe?.        ();
const nested = outer                      ();
const comparison = a < b > c;
const lessAndGreater = a < b || c > d;
const compareCall = f   (x) < 1;
const notTypeArguments = b<c>-d;
const lineBreak = f   
(1);

```

## writes TypeScript's nodes: tree

```
Program[0,475] sourceType="module"
  body[0]: VariableDeclaration[0,35] kind="const"
    declarations: VariableDeclarator[6,34]
      id: Identifier[6,11] name="state"
      init: CallExpression[14,34]
        callee: Identifier[14,22] name="useState"
        typeArguments: TSTypeParameterInstantiation[22,30]
          params: TSStringKeyword[23,29]
        arguments: Literal[31,33] raw="\"\""
  body[1]: VariableDeclaration[36,76] kind="const"
    declarations: VariableDeclarator[42,75]
      id: Identifier[42,45] name="map"
      init: NewExpression[48,75]
        callee: Identifier[52,55] name="Map"
        typeArguments: TSTypeParameterInstantiation[55,73]
          params[0]: TSStringKeyword[56,62]
          params[1]: TSArrayType[64,72]
            elementType: TSNumberKeyword[64,70]
  body[2]: VariableDeclaration[77,105] kind="const"
    declarations: VariableDeclarator[83,104]
      id: Identifier[83,86] name="set"
      init: NewExpression[89,104]
        callee: Identifier[93,96] name="Set"
        typeArguments: TSTypeParameterInstantiation[96,104]
          params: TSNumberKeyword[97,103]
  body[3]: VariableDeclaration[106,139] kind="const"
    declarations: VariableDeclarator[112,138]
      id: Identifier[112,118] name="tagged"
      init: TaggedTemplateExpression[121,138]
        tag: Identifier[121,124] name="tag"
        typeArguments: TSTypeParameterInstantiation[124,132]
          params: TSStringKeyword[125,131]
        quasi: TemplateLiteral[132,138]
          quasis: TemplateElement[133,137] value={"raw":"text","cooked":"text"} tail
  body[4]: VariableDeclaration[140,177] kind="const"
    declarations: VariableDeclarator[146,176]
      id: Identifier[146,158] name="instantiated"
      init: TSInstantiationExpression[161,176]
        expression: Identifier[161,168] name="generic"
        typeArguments: TSTypeParameterInstantiation[168,176]
          params: TSNumberKeyword[169,175]
  body[5]: VariableDeclaration[178,223] kind="const"
    declarations: VariableDeclarator[184,222]
      id: Identifier[184,196] name="optionalCall"
      init: ChainExpression[199,222]
        expression: CallExpression[199,222]
          callee: MemberExpression[199,212] optional
            object: Identifier[199,204] name="maybe"
            property: Identifier[206,212] name="method"
          typeArguments: TSTypeParameterInstantiation[212,220]
            params: TSStringKeyword[213,219]
  body[6]: VariableDeclaration[224,265] kind="const"
    declarations: VariableDeclarator[230,264]
      id: Identifier[230,244] name="optionalDirect"
      init: ChainExpression[247,264]
        expression: CallExpression[247,264] optional
          callee: Identifier[247,252] name="maybe"
          typeArguments: TSTypeParameterInstantiation[254,262]
            params: TSNumberKeyword[255,261]
  body[7]: VariableDeclaration[266,311] kind="const"
    declarations: VariableDeclarator[272,310]
      id: Identifier[272,278] name="nested"
      init: CallExpression[281,310]
        callee: Identifier[281,286] name="outer"
        typeArguments: TSTypeParameterInstantiation[286,308]
          params: TSTypeReference[287,307]
            typeName: Identifier[287,292] name="Array"
            typeArguments: TSTypeParameterInstantiation[292,307]
              params: TSTypeReference[293,306]
                typeName: Identifier[293,298] name="Array"
                typeArguments: TSTypeParameterInstantiation[298,306]
                  params: TSNumberKeyword[299,305]
  body[8]: VariableDeclaration[312,341] kind="const"
    declarations: VariableDeclarator[318,340]
      id: Identifier[318,328] name="comparison"
      init: BinaryExpression[331,340] operator=">"
        left: BinaryExpression[331,336] operator="<"
          left: Identifier[331,332] name="a"
          right: Identifier[335,336] name="b"
        right: Identifier[339,340] name="c"
  body[9]: VariableDeclaration[342,380] kind="const"
    declarations: VariableDeclarator[348,379]
      id: Identifier[348,362] name="lessAndGreater"
      init: LogicalExpression[365,379] operator="||"
        left: BinaryExpression[365,370] operator="<"
          left: Identifier[365,366] name="a"
          right: Identifier[369,370] name="b"
        right: BinaryExpression[374,379] operator=">"
          left: Identifier[374,375] name="c"
          right: Identifier[378,379] name="d"
  body[10]: VariableDeclaration[381,413] kind="const"
    declarations: VariableDeclarator[387,412]
      id: Identifier[387,398] name="compareCall"
      init: BinaryExpression[401,412] operator="<"
        left: CallExpression[401,408]
          callee: Identifier[401,402] name="f"
          typeArguments: TSTypeParameterInstantiation[402,405]
            params: TSTypeReference[403,404]
              typeName: Identifier[403,404] name="T"
          arguments: Identifier[406,407] name="x"
        right: Literal[411,412] value=1 raw="1"
  body[11]: VariableDeclaration[414,446] kind="const"
    declarations: VariableDeclarator[420,445]
      id: Identifier[420,436] name="notTypeArguments"
      init: BinaryExpression[439,445] operator=">"
        left: BinaryExpression[439,442] operator="<"
          left: Identifier[439,440] name="b"
          right: Identifier[441,442] name="c"
        right: UnaryExpression[443,445] prefix operator="-"
          argument: Identifier[444,445] name="d"
  body[12]: VariableDeclaration[447,474] kind="const"
    declarations: VariableDeclarator[453,473]
      id: Identifier[453,462] name="lineBreak"
      init: CallExpression[465,473]
        callee: Identifier[465,466] name="f"
        typeArguments: TSTypeParameterInstantiation[466,469]
          params: TSTypeReference[467,468]
            typeName: Identifier[467,468] name="T"
        arguments: Literal[471,472] value=1 raw="1"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
const state = useState<string>("");
const map = new Map<string, number[]>();
const set = new Set<number>();
const tagged = tag<string>`text`;
const instantiated = generic<number>;
const optionalCall = maybe?.method<string>();
const optionalDirect = maybe?.<number>();
const nested = outer<Array<Array<number>>>();
const comparison = (a < b) > c;
const lessAndGreater = a < b || c > d;
const compareCall = f<T>(x) < 1;
const notTypeArguments = (b < c) > -d;
const lineBreak = f<T>(1);
```

## prints {"typescript":true,"mode":"minify"}: code

```
const state=useState<string>("");const map=new Map<string,number[]>();const set=new Set<number>();const tagged=tag<string>`text`;const instantiated=generic<number>;const optionalCall=maybe?.method<string>();const optionalDirect=maybe?.<number>();const nested=outer<Array<Array<number>>>();const comparison=(a<b)>c;const lessAndGreater=a<b||c>d;const compareCall=f<T>(x)<1;const notTypeArguments=(b<c)>-d;const lineBreak=f<T>(1);
```
