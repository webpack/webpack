## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] ([15,16] name[16,27] ,[27,28] name[29,40] ,[40,41] name[42,55] )[55,56] =>[57,59] ([62,63] ...[63,66] name[66,84] )[84,85] =>[86,88] {[89,90] return[95,101] string[102,107|103,106]="baz" ;[107,108] }[111,112] ;[112,113] const[115,120] name[121,127] =[128,129] ([130,131] name[131,142] ,[142,143] name[144,155] ,[155,156] name[157,170] )[170,171] =>[172,174] ([177,178] name[178,199] ,[199,200] name[201,202] )[202,203] =>[204,206] {[207,208] return[213,219] string[220,225|221,224]="baz" ;[225,226] }[229,230] ;[230,231] const[234,239] name[240,256] =[257,258] ([261,262] name[262,270] =[271,272] {[273,274] name[274,280] :[280,281] null[281,285] }[285,286] )[286,287] =>[288,290] ([295,296] name[296,297] ,[297,298] name[299,300] ,[300,301] name[302,303] )[303,304] =>[305,307] name[314,322] .[322,323] name[323,329] ([329,330] name[330,331] ,[331,332] name[332,333] ,[333,334] name[334,335] )[335,336] const[338,343] name[344,361] =[362,363] ([366,367] name[367,375] =[376,377] {[378,379] name[384,390] :[390,391] null[392,396] }[399,400] )[400,401] =>[402,404] ([409,410] name[410,411] ,[411,412] name[413,414] ,[414,415] name[416,417] )[417,418] =>[419,421] name[428,436] .[436,437] name[437,443] ([443,444] name[444,445] ,[445,446] name[447,448] ,[448,449] name[450,451] )[451,452] end=453
```

## parses: tree

```
Program[0,453] sourceType="module"
  body[0]: VariableDeclaration[0,113] kind="const"
    declarations: VariableDeclarator[6,112]
      id: Identifier[6,12] name="foobar"
      init: ArrowFunctionExpression[15,112] expression
        params[0]: Identifier[16,27] name="argumentOne"
        params[1]: Identifier[29,40] name="argumentTwo"
        params[2]: Identifier[42,55] name="argumentThree"
        body: ArrowFunctionExpression[62,112]
          params: RestElement[63,84]
            argument: Identifier[66,84] name="restOfTheArguments"
          body: BlockStatement[89,112]
            body: ReturnStatement[95,108]
              argument: Literal[102,107] value="baz" raw="\"baz\""
  body[1]: VariableDeclaration[115,231] kind="const"
    declarations: VariableDeclarator[121,230]
      id: Identifier[121,127] name="foobaz"
      init: ArrowFunctionExpression[130,230] expression
        params[0]: Identifier[131,142] name="argumentOne"
        params[1]: Identifier[144,155] name="argumentTwo"
        params[2]: Identifier[157,170] name="argumentThree"
        body: ArrowFunctionExpression[177,230]
          params[0]: Identifier[178,199] name="restOfTheArguments123"
          params[1]: Identifier[201,202] name="j"
          body: BlockStatement[207,230]
            body: ReturnStatement[213,226]
              argument: Literal[220,225] value="baz" raw="\"baz\""
  body[2]: VariableDeclaration[234,336] kind="const"
    declarations: VariableDeclarator[240,336]
      id: Identifier[240,256] name="makeSomeFunction"
      init: ArrowFunctionExpression[261,336] expression
        params: AssignmentPattern[262,286]
          left: Identifier[262,270] name="services"
          right: ObjectExpression[273,286]
            properties: Property[274,285] kind="init"
              key: Identifier[274,280] name="logger"
              value: Literal[281,285] raw="null"
        body: ArrowFunctionExpression[295,336] expression
          params[0]: Identifier[296,297] name="a"
          params[1]: Identifier[299,300] name="b"
          params[2]: Identifier[302,303] name="c"
          body: CallExpression[314,336]
            callee: MemberExpression[314,329]
              object: Identifier[314,322] name="services"
              property: Identifier[323,329] name="logger"
            arguments[0]: Identifier[330,331] name="a"
            arguments[1]: Identifier[332,333] name="b"
            arguments[2]: Identifier[334,335] name="c"
  body[3]: VariableDeclaration[338,452] kind="const"
    declarations: VariableDeclarator[344,452]
      id: Identifier[344,361] name="makeSomeFunction2"
      init: ArrowFunctionExpression[366,452] expression
        params: AssignmentPattern[367,400]
          left: Identifier[367,375] name="services"
          right: ObjectExpression[378,400]
            properties: Property[384,396] kind="init"
              key: Identifier[384,390] name="logger"
              value: Literal[392,396] raw="null"
        body: ArrowFunctionExpression[409,452] expression
          params[0]: Identifier[410,411] name="a"
          params[1]: Identifier[413,414] name="b"
          params[2]: Identifier[416,417] name="c"
          body: CallExpression[428,452]
            callee: MemberExpression[428,443]
              object: Identifier[428,436] name="services"
              property: Identifier[437,443] name="logger"
            arguments[0]: Identifier[444,445] name="a"
            arguments[1]: Identifier[447,448] name="b"
            arguments[2]: Identifier[450,451] name="c"
```

## prints {"mode":"beautify"}: code

```
const foobar = (argumentOne, argumentTwo, argumentThree) => (
  ...restOfTheArguments
) => "baz";

const foobaz = (argumentOne, argumentTwo, argumentThree) => (
  restOfTheArguments123,
  j
) => "baz";

const makeSomeFunction = (services = { logger: null }) => (
  a,
  b,
  c
) => services.logger(a, b, c);

const makeSomeFunction2 = (
  services = {
    logger: null,
  }
) => (a, b, c) => services.logger(a, b, c);
```

## prints {"mode":"minify"}: code

```
const foobar=(argumentOne,argumentTwo,argumentThree)=>(...restOfTheArguments)=>"baz";const foobaz=(argumentOne,argumentTwo,argumentThree)=>(restOfTheArguments123,j)=>"baz";const makeSomeFunction=(services={logger:null})=>(a,b,c)=>services.logger(a,b,c);const makeSomeFunction2=(services={logger:null})=>(a,b,c)=>services.logger(a,b,c);
```

## prints {"mode":"copy"}: code

```
const foobar = (argumentOne, argumentTwo, argumentThree) =>
  (...restOfTheArguments) => {
    return "baz";
  };

const foobaz = (argumentOne, argumentTwo, argumentThree) =>
  (restOfTheArguments123, j) => {
    return "baz";
  };


const makeSomeFunction =
  (services = {logger:null}) =>
    (a, b, c) =>
      services.logger(a,b,c)

const makeSomeFunction2 =
  (services = {
    logger: null
  }) =>
    (a, b, c) =>
      services.logger(a, b, c)

```
