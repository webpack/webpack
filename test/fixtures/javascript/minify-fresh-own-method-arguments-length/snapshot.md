## tokenizes: tokens

```
function[0,8] name[9,25] ([25,26] )[26,27] {[28,29] if[34,36] ([37,38] name[38,47] .[47,48] name[48,54] ==/!=/===/!==[55,58] num[59,60] )[60,61] {[62,63] throw[72,77] new[78,81] name[82,87] ([87,88] string[88,112|89,111]="arguments were dropped" )[112,113] ;[113,114] }[119,120] return[126,132] {[133,134] name[143,144] ([144,145] name[145,150] =[151,152] name[153,162] .[162,163] name[163,169] )[169,170] {[171,172] return[185,191] name[192,197] ;[197,198] }[207,208] ,[208,209] }[214,215] .[215,216] name[216,217] ([217,218] )[218,219] ;[219,220] }[221,222] function[224,232] name[233,244] ([244,245] )[245,246] {[247,248] if[253,255] ([256,257] name[257,266] .[266,267] name[267,273] ==/!=/===/!==[274,277] num[278,279] )[279,280] {[281,282] throw[291,296] new[297,300] name[301,306] ([306,307] string[307,331|308,330]="arguments were dropped" )[331,332] ;[332,333] }[338,339] return[345,351] {[352,353] name[362,363] ([363,364] name[364,369] =[370,371] name[372,376] ([376,377] string[377,395|378,394]="arguments.length" )[395,396] )[396,397] {[398,399] return[412,418] name[419,424] ;[424,425] }[434,435] ,[435,436] }[441,442] .[442,443] name[443,444] ([444,445] )[445,446] ;[446,447] }[448,449] const[451,456] name[457,469] =[470,471] {[472,473] name[478,487] :[487,488] {[489,490] name[499,504] :[504,505] num[506,507] ,[507,508] }[513,514] ,[514,515] name[520,521] ([521,522] name[522,527] =[528,529] super[530,535] .[535,536] name[536,541] )[541,542] {[543,544] return[553,559] name[560,565] ;[565,566] }[571,572] ,[572,573] }[574,575] ;[575,576] function[578,586] name[587,600] ([600,601] )[601,602] {[603,604] return[609,615] {[616,617] name[626,627] ([627,628] )[628,629] {[630,631] return[644,650] name[651,660] .[660,661] name[661,667] ;[667,668] }[677,678] ,[678,679] }[684,685] .[685,686] name[686,687] ([687,688] )[688,689] ;[689,690] }[691,692] const[694,699] name[700,709] =[710,711] {[712,713] name[718,727] :[727,728] {[729,730] name[739,744] :[744,745] num[746,747] ,[747,748] }[753,754] ,[754,755] name[760,761] ([761,762] )[762,763] {[764,765] return[774,780] super[781,786] .[786,787] name[787,792] ;[792,793] }[798,799] ,[799,800] }[801,802] ;[802,803] const[805,810] name[811,822] =[823,824] {[825,826] name[831,832] ([832,833] name[833,838] =[839,840] num[841,842] )[842,843] {[844,845] return[854,860] name[861,866] ;[866,867] }[872,873] ,[873,874] }[875,876] ;[876,877] name[879,886] .[886,887] name[887,890] ([890,891] name[896,912] ([912,913] num[913,914] ,[914,915] num[916,917] )[917,918] ,[918,919] name[924,935] ([935,936] num[936,937] ,[937,938] num[939,940] )[940,941] ,[941,942] name[947,959] .[959,960] name[960,961] ([961,962] )[962,963] ,[963,964] name[969,982] ([982,983] num[983,984] ,[984,985] num[986,987] )[987,988] ,[988,989] name[994,1003] .[1003,1004] name[1004,1005] ([1005,1006] )[1006,1007] ,[1007,1008] name[1013,1024] .[1024,1025] name[1025,1026] ([1026,1027] )[1027,1028] )[1029,1030] ;[1030,1031] end=1032
```

## parses: tree

```
Program[0,1032] sourceType="module"
  body[0]: FunctionDeclaration[0,222]
    id: Identifier[9,25] name="argumentsDefault"
    body: BlockStatement[28,222]
      body[0]: IfStatement[34,120]
        test: BinaryExpression[38,60] operator="!=="
          left: MemberExpression[38,54]
            object: Identifier[38,47] name="arguments"
            property: Identifier[48,54] name="length"
          right: Literal[59,60] value=2 raw="2"
        consequent: BlockStatement[62,120]
          body: ThrowStatement[72,114]
            argument: NewExpression[78,113]
              callee: Identifier[82,87] name="Error"
              arguments: Literal[88,112] value="arguments were dropped" raw="\"arguments were dropped\""
      body[1]: ReturnStatement[126,220]
        argument: CallExpression[133,219]
          callee: MemberExpression[133,217]
            object: ObjectExpression[133,215]
              properties: Property[143,208] method kind="init"
                key: Identifier[143,144] name="m"
                value: FunctionExpression[144,208]
                  params: AssignmentPattern[145,169]
                    left: Identifier[145,150] name="value"
                    right: MemberExpression[153,169]
                      object: Identifier[153,162] name="arguments"
                      property: Identifier[163,169] name="length"
                  body: BlockStatement[171,208]
                    body: ReturnStatement[185,198]
                      argument: Identifier[192,197] name="value"
            property: Identifier[216,217] name="m"
  body[1]: FunctionDeclaration[224,449]
    id: Identifier[233,244] name="evalDefault"
    body: BlockStatement[247,449]
      body[0]: IfStatement[253,339]
        test: BinaryExpression[257,279] operator="!=="
          left: MemberExpression[257,273]
            object: Identifier[257,266] name="arguments"
            property: Identifier[267,273] name="length"
          right: Literal[278,279] value=2 raw="2"
        consequent: BlockStatement[281,339]
          body: ThrowStatement[291,333]
            argument: NewExpression[297,332]
              callee: Identifier[301,306] name="Error"
              arguments: Literal[307,331] value="arguments were dropped" raw="\"arguments were dropped\""
      body[1]: ReturnStatement[345,447]
        argument: CallExpression[352,446]
          callee: MemberExpression[352,444]
            object: ObjectExpression[352,442]
              properties: Property[362,435] method kind="init"
                key: Identifier[362,363] name="m"
                value: FunctionExpression[363,435]
                  params: AssignmentPattern[364,396]
                    left: Identifier[364,369] name="value"
                    right: CallExpression[372,396]
                      callee: Identifier[372,376] name="eval"
                      arguments: Literal[377,395] value="arguments.length" raw="\"arguments.length\""
                  body: BlockStatement[398,435]
                    body: ReturnStatement[412,425]
                      argument: Identifier[419,424] name="value"
            property: Identifier[443,444] name="m"
  body[2]: VariableDeclaration[451,576] kind="const"
    declarations: VariableDeclarator[457,575]
      id: Identifier[457,469] name="superDefault"
      init: ObjectExpression[472,575]
        properties[0]: Property[478,514] kind="init"
          key: Identifier[478,487] name="__proto__"
          value: ObjectExpression[489,514]
            properties: Property[499,507] kind="init"
              key: Identifier[499,504] name="value"
              value: Literal[506,507] value=7 raw="7"
        properties[1]: Property[520,572] method kind="init"
          key: Identifier[520,521] name="m"
          value: FunctionExpression[521,572]
            params: AssignmentPattern[522,541]
              left: Identifier[522,527] name="value"
              right: MemberExpression[530,541]
                object: Super[530,535]
                property: Identifier[536,541] name="value"
            body: BlockStatement[543,572]
              body: ReturnStatement[553,566]
                argument: Identifier[560,565] name="value"
  body[3]: FunctionDeclaration[578,692]
    id: Identifier[587,600] name="argumentsBody"
    body: BlockStatement[603,692]
      body: ReturnStatement[609,690]
        argument: CallExpression[616,689]
          callee: MemberExpression[616,687]
            object: ObjectExpression[616,685]
              properties: Property[626,678] method kind="init"
                key: Identifier[626,627] name="m"
                value: FunctionExpression[627,678]
                  body: BlockStatement[630,678]
                    body: ReturnStatement[644,668]
                      argument: MemberExpression[651,667]
                        object: Identifier[651,660] name="arguments"
                        property: Identifier[661,667] name="length"
            property: Identifier[686,687] name="m"
  body[4]: VariableDeclaration[694,803] kind="const"
    declarations: VariableDeclarator[700,802]
      id: Identifier[700,709] name="superBody"
      init: ObjectExpression[712,802]
        properties[0]: Property[718,754] kind="init"
          key: Identifier[718,727] name="__proto__"
          value: ObjectExpression[729,754]
            properties: Property[739,747] kind="init"
              key: Identifier[739,744] name="value"
              value: Literal[746,747] value=7 raw="7"
        properties[1]: Property[760,799] method kind="init"
          key: Identifier[760,761] name="m"
          value: FunctionExpression[761,799]
            body: BlockStatement[764,799]
              body: ReturnStatement[774,793]
                argument: MemberExpression[781,792]
                  object: Super[781,786]
                  property: Identifier[787,792] name="value"
  body[5]: VariableDeclaration[805,877] kind="const"
    declarations: VariableDeclarator[811,876]
      id: Identifier[811,822] name="safeDefault"
      init: ObjectExpression[825,876]
        properties: Property[831,873] method kind="init"
          key: Identifier[831,832] name="m"
          value: FunctionExpression[832,873]
            params: AssignmentPattern[833,842]
              left: Identifier[833,838] name="value"
              right: Literal[841,842] value=5 raw="5"
            body: BlockStatement[844,873]
              body: ReturnStatement[854,867]
                argument: Identifier[861,866] name="value"
  body[6]: ExpressionStatement[879,1031]
    expression: CallExpression[879,1030]
      callee: MemberExpression[879,890]
        object: Identifier[879,886] name="console"
        property: Identifier[887,890] name="log"
      arguments[0]: CallExpression[896,918]
        callee: Identifier[896,912] name="argumentsDefault"
        arguments[0]: Literal[913,914] value=1 raw="1"
        arguments[1]: Literal[916,917] value=2 raw="2"
      arguments[1]: CallExpression[924,941]
        callee: Identifier[924,935] name="evalDefault"
        arguments[0]: Literal[936,937] value=1 raw="1"
        arguments[1]: Literal[939,940] value=2 raw="2"
      arguments[2]: CallExpression[947,963]
        callee: MemberExpression[947,961]
          object: Identifier[947,959] name="superDefault"
          property: Identifier[960,961] name="m"
      arguments[3]: CallExpression[969,988]
        callee: Identifier[969,982] name="argumentsBody"
        arguments[0]: Literal[983,984] value=1 raw="1"
        arguments[1]: Literal[986,987] value=2 raw="2"
      arguments[4]: CallExpression[994,1007]
        callee: MemberExpression[994,1005]
          object: Identifier[994,1003] name="superBody"
          property: Identifier[1004,1005] name="m"
      arguments[5]: CallExpression[1013,1028]
        callee: MemberExpression[1013,1026]
          object: Identifier[1013,1024] name="safeDefault"
          property: Identifier[1025,1026] name="m"
```

## prints {"mode":"beautify"}: code

```
function argumentsDefault() {
  if (arguments.length !== 2) {
    throw new Error("arguments were dropped");
  }

  return {
    m(value = arguments.length) {
      return value;
    },
  }.m();
}

function evalDefault() {
  if (arguments.length !== 2) {
    throw new Error("arguments were dropped");
  }

  return {
    m(value = eval("arguments.length")) {
      return value;
    },
  }.m();
}

const superDefault = {
  __proto__: {
    value: 7,
  },
  m(value = super.value) {
    return value;
  },
};

function argumentsBody() {
  return {
    m() {
      return arguments.length;
    },
  }.m();
}

const superBody = {
  __proto__: {
    value: 7,
  },
  m() {
    return super.value;
  },
};

const safeDefault = {
  m(value = 5) {
    return value;
  },
};

console.log(
  argumentsDefault(1, 2),
  evalDefault(1, 2),
  superDefault.m(),
  argumentsBody(1, 2),
  superBody.m(),
  safeDefault.m()
);
```

## prints {"mode":"minify"}: code

```
function argumentsDefault(){if(arguments.length!==2){throw new Error("arguments were dropped")}return{m(value=arguments.length){return value}}.m()}function evalDefault(){if(arguments.length!==2){throw new Error("arguments were dropped")}return{m(value=eval("arguments.length")){return value}}.m()}const superDefault={__proto__:{value:7},m(value=super.value){return value}};function argumentsBody(){return{m(){return arguments.length}}.m()}const superBody={__proto__:{value:7},m(){return super.value}};const safeDefault={m(value=5){return value}};console.log(argumentsDefault(1,2),evalDefault(1,2),superDefault.m(),argumentsBody(1,2),superBody.m(),safeDefault.m());
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify","sourceType":"script"}: code

```
function argumentsDefault(){if(arguments.length!==2)throw new Error(`arguments were dropped`);return 0}function evalDefault(){if(arguments.length!==2)throw new Error(`arguments were dropped`);return{m(value=eval(`arguments.length`)){return value}}.m()}const superDefault={__proto__:{value:7},m(e=super.value){return e}};function argumentsBody(){return 0}const superBody={__proto__:{value:7},m(){return super.value}},safeDefault={m:(e=5)=>e};console.log(argumentsDefault(1,2),evalDefault(1,2),superDefault.m(),argumentsBody(1,2),superBody.m(),safeDefault.m());
```

## prints {"compress":{"defaults":true,"passes":10},"mangle":false,"mode":"minify","sourceType":"script","module":false}: code

```
function argumentsDefault(){if(arguments.length!==2)throw new Error("arguments were dropped");return 0}function evalDefault(){if(arguments.length!==2)throw new Error("arguments were dropped");return{m(value=eval("arguments.length")){return value}}.m()}const superDefault={__proto__:{value:7},m(value=super.value){return value}};function argumentsBody(){return 0}const superBody={__proto__:{value:7},m(){return super.value}},safeDefault={m:(value=5)=>value};console.log(argumentsDefault(1,2),evalDefault(1,2),superDefault.m(),argumentsBody(1,2),superBody.m(),safeDefault.m());
```

## prints {"mode":"minify","sourceType":"script","module":false,"ecma":2020,"compress":{"evaluate":false},"mangle":false}: code

```
function argumentsDefault(){if(arguments.length!==2)throw new Error(`arguments were dropped`);return{m(value=arguments.length){return value}}.m()}function evalDefault(){if(arguments.length!==2)throw new Error(`arguments were dropped`);return{m(value=eval(`arguments.length`)){return value}}.m()}const superDefault={__proto__:{value:7},m(value=super.value){return value}};function argumentsBody(){return{m(){return arguments.length}}.m()}const superBody={__proto__:{value:7},m(){return super.value}},safeDefault={m:(value=5)=>value};console.log(argumentsDefault(1,2),evalDefault(1,2),superDefault.m(),argumentsBody(1,2),superBody.m(),safeDefault.m());
```

## prints {"mode":"minify","sourceType":"script","module":false,"ecma":2020,"compress":{"inline":false},"mangle":false}: code

```
function argumentsDefault(){if(arguments.length!==2)throw new Error(`arguments were dropped`);return{m(value=arguments.length){return value}}.m()}function evalDefault(){if(arguments.length!==2)throw new Error(`arguments were dropped`);return{m(value=eval(`arguments.length`)){return value}}.m()}const superDefault={__proto__:{value:7},m(value=super.value){return value}};function argumentsBody(){return{m(){return arguments.length}}.m()}const superBody={__proto__:{value:7},m(){return super.value}},safeDefault={m:(value=5)=>value};console.log(argumentsDefault(1,2),evalDefault(1,2),superDefault.m(),argumentsBody(1,2),superBody.m(),safeDefault.m());
```

## prints {"mode":"minify","sourceType":"script","module":false,"ecma":2020,"compress":{"unused":false},"mangle":false}: code

```
function argumentsDefault(){if(arguments.length!==2)throw new Error(`arguments were dropped`);return{m(value=arguments.length){return value}}.m()}function evalDefault(){if(arguments.length!==2)throw new Error(`arguments were dropped`);return{m(value=eval(`arguments.length`)){return value}}.m()}const superDefault={__proto__:{value:7},m(value=super.value){return value}};function argumentsBody(){return{m(){return arguments.length}}.m()}const superBody={__proto__:{value:7},m(){return super.value}},safeDefault={m:(value=5)=>value};console.log(argumentsDefault(1,2),evalDefault(1,2),superDefault.m(),argumentsBody(1,2),superBody.m(),safeDefault.m());
```

## prints {"mode":"minify","sourceType":"script","module":false,"ecma":2020,"compress":{"defaults":false},"mangle":false}: code

```
function argumentsDefault(){if(arguments.length!==2)throw new Error(`arguments were dropped`);return{m(value=arguments.length){return value}}.m()}function evalDefault(){if(arguments.length!==2)throw new Error(`arguments were dropped`);return{m(value=eval(`arguments.length`)){return value}}.m()}const superDefault={__proto__:{value:7},m(value=super.value){return value}};function argumentsBody(){return{m(){return arguments.length}}.m()}const superBody={__proto__:{value:7},m(){return super.value}},safeDefault={m:(value=5)=>value};console.log(argumentsDefault(1,2),evalDefault(1,2),superDefault.m(),argumentsBody(1,2),superBody.m(),safeDefault.m());
```

## prints {"mode":"copy"}: code

```
function argumentsDefault() {
    if (arguments.length !== 2) {
        throw new Error("arguments were dropped");
    }

    return {
        m(value = arguments.length) {
            return value;
        },
    }.m();
}

function evalDefault() {
    if (arguments.length !== 2) {
        throw new Error("arguments were dropped");
    }

    return {
        m(value = eval("arguments.length")) {
            return value;
        },
    }.m();
}

const superDefault = {
    __proto__: {
        value: 7,
    },
    m(value = super.value) {
        return value;
    },
};

function argumentsBody() {
    return {
        m() {
            return arguments.length;
        },
    }.m();
}

const superBody = {
    __proto__: {
        value: 7,
    },
    m() {
        return super.value;
    },
};

const safeDefault = {
    m(value = 5) {
        return value;
    },
};

console.log(
    argumentsDefault(1, 2),
    evalDefault(1, 2),
    superDefault.m(),
    argumentsBody(1, 2),
    superBody.m(),
    safeDefault.m()
);

```

## prints {"mode":"minify","compress":{"defaults":true,"passes":10},"mangle":false}: code

```
function argumentsDefault(){if(arguments.length!==2)throw new Error("arguments were dropped");return 0}function evalDefault(){if(arguments.length!==2)throw new Error("arguments were dropped");return{m(value=eval("arguments.length")){return value}}.m()}const superDefault={__proto__:{value:7},m(value=super.value){return value}};function argumentsBody(){return 0}const superBody={__proto__:{value:7},m(){return super.value}},safeDefault={m:(value=5)=>value};console.log(argumentsDefault(1,2),evalDefault(1,2),superDefault.m(),argumentsBody(1,2),superBody.m(),safeDefault.m());
```
