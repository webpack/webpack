## tokenizes: tokens

```
const[0,5] {[6,7] name[8,11] ,[11,12] name[13,16] ,[16,17] name[18,23] ,[23,24] name[25,29] ,[29,30] name[31,35] ,[35,36] name[37,40] ,[40,41] name[42,47] ,[47,48] name[49,54] ,[54,55] name[56,60] ,[60,61] name[62,65] }[66,67] =[68,69] name[70,77] ([77,78] string[78,90|79,89]="./my-utils" )[90,91] ;[91,92] const[93,98] {[99,100] name[101,105] ,[105,106] name[107,111] ,[111,112] name[113,119] ,[119,120] name[121,126] ,[126,127] name[128,133] ,[133,134] name[135,139] ,[139,140] name[141,147] ,[147,148] name[149,155] ,[155,156] name[157,162] ,[162,163] name[164,168] ,[168,169] name[170,177] }[178,179] =[180,181] name[182,189] ([189,190] string[190,202|191,201]="./my-utils" )[202,203] ;[203,204] const[206,211] name[212,244] =[245,246] name[247,254] ([254,255] string[255,289|256,288]="MyReallyExtrememlyLongModuleName" )[289,290] ;[290,291] const[293,298] name[299,305] =[306,307] name[308,315] ([315,316] name[319,325] .[325,326] name[326,336] ?[341,342] name[343,347] .[347,348] name[348,352] ([352,353] name[353,362] ,[362,363] string[364,382|365,381]="../standalone.js" )[382,383] :[388,389] name[390,394] .[394,395] name[395,399] ([399,400] name[400,409] ,[409,410] string[411,415|412,414]=".." )[415,416] )[417,418] ;[418,419] const[421,426] name[427,434] =[435,436] name[437,444] ([444,445] name[448,452] .[452,453] name[453,457] ([457,458] name[463,472] ,[472,473] name[478,484] .[484,485] name[485,495] ?[496,497] string[498,516|499,515]="../standalone.js" :[517,518] string[519,523|520,522]=".." )[526,527] )[528,529] ;[529,530] const[532,537] name[538,545] =[546,547] name[548,555] ([555,556] string[556,631|557,630]="./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module" )[631,632] end=633
```

## parses: tree

```
Program[0,633] sourceType="module"
  body[0]: VariableDeclaration[0,92] kind="const"
    declarations: VariableDeclarator[6,91]
      id: ObjectPattern[6,67]
        properties[0]: Property[8,11] shorthand kind="init"
          key: Identifier[8,11] name="one"
          value: Identifier[8,11] name="one"
        properties[1]: Property[13,16] shorthand kind="init"
          key: Identifier[13,16] name="two"
          value: Identifier[13,16] name="two"
        properties[2]: Property[18,23] shorthand kind="init"
          key: Identifier[18,23] name="three"
          value: Identifier[18,23] name="three"
        properties[3]: Property[25,29] shorthand kind="init"
          key: Identifier[25,29] name="four"
          value: Identifier[25,29] name="four"
        properties[4]: Property[31,35] shorthand kind="init"
          key: Identifier[31,35] name="five"
          value: Identifier[31,35] name="five"
        properties[5]: Property[37,40] shorthand kind="init"
          key: Identifier[37,40] name="six"
          value: Identifier[37,40] name="six"
        properties[6]: Property[42,47] shorthand kind="init"
          key: Identifier[42,47] name="seven"
          value: Identifier[42,47] name="seven"
        properties[7]: Property[49,54] shorthand kind="init"
          key: Identifier[49,54] name="eight"
          value: Identifier[49,54] name="eight"
        properties[8]: Property[56,60] shorthand kind="init"
          key: Identifier[56,60] name="nine"
          value: Identifier[56,60] name="nine"
        properties[9]: Property[62,65] shorthand kind="init"
          key: Identifier[62,65] name="ten"
          value: Identifier[62,65] name="ten"
      init: CallExpression[70,91]
        callee: Identifier[70,77] name="require"
        arguments: Literal[78,90] value="./my-utils" raw="'./my-utils'"
  body[1]: VariableDeclaration[93,204] kind="const"
    declarations: VariableDeclarator[99,203]
      id: ObjectPattern[99,179]
        properties[0]: Property[101,105] shorthand kind="init"
          key: Identifier[101,105] name="one1"
          value: Identifier[101,105] name="one1"
        properties[1]: Property[107,111] shorthand kind="init"
          key: Identifier[107,111] name="two1"
          value: Identifier[107,111] name="two1"
        properties[2]: Property[113,119] shorthand kind="init"
          key: Identifier[113,119] name="three1"
          value: Identifier[113,119] name="three1"
        properties[3]: Property[121,126] shorthand kind="init"
          key: Identifier[121,126] name="four1"
          value: Identifier[121,126] name="four1"
        properties[4]: Property[128,133] shorthand kind="init"
          key: Identifier[128,133] name="five1"
          value: Identifier[128,133] name="five1"
        properties[5]: Property[135,139] shorthand kind="init"
          key: Identifier[135,139] name="six1"
          value: Identifier[135,139] name="six1"
        properties[6]: Property[141,147] shorthand kind="init"
          key: Identifier[141,147] name="seven1"
          value: Identifier[141,147] name="seven1"
        properties[7]: Property[149,155] shorthand kind="init"
          key: Identifier[149,155] name="eight1"
          value: Identifier[149,155] name="eight1"
        properties[8]: Property[157,162] shorthand kind="init"
          key: Identifier[157,162] name="nine1"
          value: Identifier[157,162] name="nine1"
        properties[9]: Property[164,168] shorthand kind="init"
          key: Identifier[164,168] name="ten1"
          value: Identifier[164,168] name="ten1"
        properties[10]: Property[170,177] shorthand kind="init"
          key: Identifier[170,177] name="eleven1"
          value: Identifier[170,177] name="eleven1"
      init: CallExpression[182,203]
        callee: Identifier[182,189] name="require"
        arguments: Literal[190,202] value="./my-utils" raw="'./my-utils'"
  body[2]: VariableDeclaration[206,291] kind="const"
    declarations: VariableDeclarator[212,290]
      id: Identifier[212,244] name="MyReallyExtrememlyLongModuleName"
      init: CallExpression[247,290]
        callee: Identifier[247,254] name="require"
        arguments: Literal[255,289] value="MyReallyExtrememlyLongModuleName" raw="'MyReallyExtrememlyLongModuleName'"
  body[3]: VariableDeclaration[293,419] kind="const"
    declarations: VariableDeclarator[299,418]
      id: Identifier[299,305] name="plugin"
      init: CallExpression[308,418]
        callee: Identifier[308,315] name="require"
        arguments: ConditionalExpression[319,416]
          test: MemberExpression[319,336]
            object: Identifier[319,325] name="global"
            property: Identifier[326,336] name="STANDALONE"
          consequent: CallExpression[343,383]
            callee: MemberExpression[343,352]
              object: Identifier[343,347] name="path"
              property: Identifier[348,352] name="join"
            arguments[0]: Identifier[353,362] name="__dirname"
            arguments[1]: Literal[364,382] value="../standalone.js" raw="\"../standalone.js\""
          alternate: CallExpression[390,416]
            callee: MemberExpression[390,399]
              object: Identifier[390,394] name="path"
              property: Identifier[395,399] name="join"
            arguments[0]: Identifier[400,409] name="__dirname"
            arguments[1]: Literal[411,415] value=".." raw="\"..\""
  body[4]: VariableDeclaration[421,530] kind="const"
    declarations: VariableDeclarator[427,529]
      id: Identifier[427,434] name="plugin2"
      init: CallExpression[437,529]
        callee: Identifier[437,444] name="require"
        arguments: CallExpression[448,527]
          callee: MemberExpression[448,457]
            object: Identifier[448,452] name="path"
            property: Identifier[453,457] name="join"
          arguments[0]: Identifier[463,472] name="__dirname"
          arguments[1]: ConditionalExpression[478,523]
            test: MemberExpression[478,495]
              object: Identifier[478,484] name="global"
              property: Identifier[485,495] name="STANDALONE"
            consequent: Literal[498,516] value="../standalone.js" raw="\"../standalone.js\""
            alternate: Literal[519,523] value=".." raw="'..'"
  body[5]: VariableDeclaration[532,632] kind="const"
    declarations: VariableDeclarator[538,632]
      id: Identifier[538,545] name="plugin3"
      init: CallExpression[548,632]
        callee: Identifier[548,555] name="require"
        arguments: Literal[556,631] value="./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module" raw="'./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module'"
```

## prints {"mode":"beautify"}: code

```
const { one, two, three, four, five, six, seven, eight, nine, ten } =
  require("./my-utils");
const {
  one1,
  two1,
  three1,
  four1,
  five1,
  six1,
  seven1,
  eight1,
  nine1,
  ten1,
  eleven1
} =
  require("./my-utils");

const MyReallyExtrememlyLongModuleName =
  require("MyReallyExtrememlyLongModuleName");

const plugin =
  require(
    global.STANDALONE ? path.join(__dirname, "../standalone.js") : path.join(
      __dirname,
      ".."
    )
  );

const plugin2 =
  require(path.join(__dirname, global.STANDALONE ? "../standalone.js" : ".."));

const plugin3 =
  require(
    "./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module"
  );
```

## prints {"mode":"minify"}: code

```
const{one,two,three,four,five,six,seven,eight,nine,ten}=require("./my-utils");const{one1,two1,three1,four1,five1,six1,seven1,eight1,nine1,ten1,eleven1}=require("./my-utils");const MyReallyExtrememlyLongModuleName=require("MyReallyExtrememlyLongModuleName");const plugin=require(global.STANDALONE?path.join(__dirname,"../standalone.js"):path.join(__dirname,".."));const plugin2=require(path.join(__dirname,global.STANDALONE?"../standalone.js":".."));const plugin3=require("./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module");
```

## prints {"mode":"copy"}: code

```
const { one, two, three, four, five, six, seven, eight, nine, ten } = require('./my-utils');
const { one1, two1, three1, four1, five1, six1, seven1, eight1, nine1, ten1, eleven1 } = require('./my-utils');

const MyReallyExtrememlyLongModuleName = require('MyReallyExtrememlyLongModuleName');

const plugin = require(
  global.STANDALONE
    ? path.join(__dirname, "../standalone.js")
    : path.join(__dirname, "..")
);

const plugin2 = require(
  path.join(
    __dirname,
    global.STANDALONE ? "../standalone.js" : '..'
  )
);

const plugin3 = require('./a/long/long/long/long/long/long/long/long/long/long/long/path/to/module')

```
