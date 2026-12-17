## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[14,15] {[15,16] [[16,17] string[17,20|18,19]="a" ][20,21] :[21,22] num[22,23] ,[23,24] [[24,25] num[25,26] ][26,27] :[27,28] num[28,29] ,[29,30] [[30,31] string[31,36|32,35]="b c" ][36,37] :[37,38] num[38,39] ,[39,40] [[40,41] string[41,52|42,51]="__proto__" ][52,53] :[53,54] num[54,55] ,[55,56] [[56,57] string[57,68|58,67]="__proto__" ][68,69] ([69,70] )[70,71] {[71,72] }[72,73] }[73,74] ;[74,75] export[76,82] class[83,88] name[89,90] {[90,91] [[91,92] string[92,95|93,94]="m" ][95,96] ([96,97] )[97,98] {[98,99] }[99,100] name[101,107] [[108,109] string[109,112|110,111]="x" ][112,113] =[113,114] num[114,115] ;[115,116] [[117,118] string[118,131|119,130]="constructor" ][131,132] ([132,133] )[133,134] {[134,135] }[135,136] name[137,143] [[144,145] string[145,156|146,155]="prototype" ][156,157] ([157,158] )[158,159] {[159,160] }[160,161] [[162,163] string[163,177|164,176]="#constructor" ][177,178] =[178,179] num[179,180] ;[180,181] [[182,183] string[183,187|184,186]="#x" ][187,188] ([188,189] )[189,190] {[190,191] }[191,192] [[193,194] name[194,197] ][197,198] ([198,199] )[199,200] {[200,201] return[201,207] num[208,209] }[209,210] name[211,214] [[215,216] null[216,220] ][220,221] ([221,222] )[222,223] {[223,224] return[224,230] num[231,232] }[232,233] }[233,234] export[235,241] function[242,250] name[251,252] ([252,253] {[253,254] [[254,255] string[255,258|256,257]="k" ][258,259] :[259,260] name[260,261] ,[261,262] [[262,263] string[263,274|264,273]="__proto__" ][274,275] :[275,276] name[276,277] ,[277,278] [[278,279] name[279,282] ][282,283] :[283,284] name[284,285] ,[285,286] [[286,287] null[287,291] ][291,292] :[292,293] name[293,294] }[294,295] )[295,296] {[296,297] return[297,303] [[304,305] name[305,306] ,[306,307] name[307,308] ,[308,309] name[309,310] ,[310,311] name[311,312] ][312,313] }[313,314] export[315,321] function[322,330] name[331,332] ([332,333] name[333,336] )[336,337] {[337,338] return[338,344] {[345,346] [[346,347] name[347,350] ][350,351] :[351,352] num[352,353] }[353,354] }[354,355] end=355
```

## parses: tree

```
Program[0,355] sourceType="module"
  body[0]: ExportNamedDeclaration[0,75]
    declaration: VariableDeclaration[7,75] kind="const"
      declarations: VariableDeclarator[13,74]
        id: Identifier[13,14] name="o"
        init: ObjectExpression[15,74]
          properties[0]: Property[16,23] computed kind="init"
            key: Literal[17,20] value="a" raw="\"a\""
            value: Literal[22,23] value=1 raw="1"
          properties[1]: Property[24,29] computed kind="init"
            key: Literal[25,26] value=1 raw="1"
            value: Literal[28,29] value=2 raw="2"
          properties[2]: Property[30,39] computed kind="init"
            key: Literal[31,36] value="b c" raw="\"b c\""
            value: Literal[38,39] value=3 raw="3"
          properties[3]: Property[40,55] computed kind="init"
            key: Literal[41,52] value="__proto__" raw="\"__proto__\""
            value: Literal[54,55] value=4 raw="4"
          properties[4]: Property[56,73] computed method kind="init"
            key: Literal[57,68] value="__proto__" raw="\"__proto__\""
            value: FunctionExpression[69,73]
              body: BlockStatement[71,73]
  body[1]: ExportNamedDeclaration[76,234]
    declaration: ClassDeclaration[83,234]
      id: Identifier[89,90] name="C"
      body: ClassBody[90,234]
        body[0]: MethodDefinition[91,100] computed kind="method"
          key: Literal[92,95] value="m" raw="\"m\""
          value: FunctionExpression[96,100]
            body: BlockStatement[98,100]
        body[1]: PropertyDefinition[101,116] computed static
          key: Literal[109,112] value="x" raw="\"x\""
          value: Literal[114,115] value=1 raw="1"
        body[2]: MethodDefinition[117,136] computed kind="method"
          key: Literal[118,131] value="constructor" raw="\"constructor\""
          value: FunctionExpression[132,136]
            body: BlockStatement[134,136]
        body[3]: MethodDefinition[137,161] computed static kind="method"
          key: Literal[145,156] value="prototype" raw="\"prototype\""
          value: FunctionExpression[157,161]
            body: BlockStatement[159,161]
        body[4]: PropertyDefinition[162,181] computed
          key: Literal[163,177] value="#constructor" raw="\"#constructor\""
          value: Literal[179,180] value=1 raw="1"
        body[5]: MethodDefinition[182,192] computed kind="method"
          key: Literal[183,187] value="#x" raw="\"#x\""
          value: FunctionExpression[188,192]
            body: BlockStatement[190,192]
        body[6]: MethodDefinition[193,210] computed kind="method"
          key: Identifier[194,197] name="NaN"
          value: FunctionExpression[198,210]
            body: BlockStatement[200,210]
              body: ReturnStatement[201,209]
                argument: Literal[208,209] value=1 raw="1"
        body[7]: MethodDefinition[211,233] computed kind="get"
          key: Literal[216,220] raw="null"
          value: FunctionExpression[221,233]
            body: BlockStatement[223,233]
              body: ReturnStatement[224,232]
                argument: Literal[231,232] value=2 raw="2"
  body[2]: ExportNamedDeclaration[235,314]
    declaration: FunctionDeclaration[242,314]
      id: Identifier[251,252] name="f"
      params: ObjectPattern[253,295]
        properties[0]: Property[254,261] computed kind="init"
          key: Literal[255,258] value="k" raw="\"k\""
          value: Identifier[260,261] name="v"
        properties[1]: Property[262,277] computed kind="init"
          key: Literal[263,274] value="__proto__" raw="\"__proto__\""
          value: Identifier[276,277] name="p"
        properties[2]: Property[278,285] computed kind="init"
          key: Identifier[279,282] name="NaN"
          value: Identifier[284,285] name="n"
        properties[3]: Property[286,294] computed kind="init"
          key: Literal[287,291] raw="null"
          value: Identifier[293,294] name="u"
      body: BlockStatement[296,314]
        body: ReturnStatement[297,313]
          argument: ArrayExpression[304,313]
            elements[0]: Identifier[305,306] name="v"
            elements[1]: Identifier[307,308] name="p"
            elements[2]: Identifier[309,310] name="n"
            elements[3]: Identifier[311,312] name="u"
  body[3]: ExportNamedDeclaration[315,355]
    declaration: FunctionDeclaration[322,355]
      id: Identifier[331,332] name="g"
      params: Identifier[333,336] name="NaN"
      body: BlockStatement[337,355]
        body: ReturnStatement[338,354]
          argument: ObjectExpression[345,354]
            properties: Property[346,353] computed kind="init"
              key: Identifier[347,350] name="NaN"
              value: Literal[352,353] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export const o = {
  ["a"]: 1,
  [1]: 2,
  ["b c"]: 3,
  ["__proto__"]: 4,
  ["__proto__"]() {},
};
export class C {
  ["m"]() {}
  static ["x"]=1;
  ["constructor"]() {}
  static ["prototype"]() {}
  ["#constructor"]=1;
  ["#x"]() {}
  [NaN]() {
    return 1;
  }
  get [null]() {
    return 2;
  }
}
export function f({ ["k"]: v, ["__proto__"]: p, [NaN]: n, [null]: u }) {
  return [v, p, n, u];
}
export function g(NaN) {
  return { [NaN]: 1 };
}
```

## prints {"mode":"minify"}: code

```
export const o={["a"]:1,[1]:2,["b c"]:3,["__proto__"]:4,["__proto__"](){}};export class C{["m"](){}static["x"]=1;["constructor"](){}static["prototype"](){}["#constructor"]=1;["#x"](){}[NaN](){return 1}get[null](){return 2}}export function f({["k"]:v,["__proto__"]:p,[NaN]:n,[null]:u}){return[v,p,n,u]}export function g(NaN){return{[NaN]:1}}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export const o={a:1,1:2,"b c":3,["__proto__"]:4,__proto__(){}};export class C{m(){}static x=1;["constructor"](){}static["prototype"](){}["#constructor"]=1;"#x"(){}NaN(){return 1}get null(){return 2}}export function f({k:t,__proto__:r,NaN:n,null:u}){return[t,r,n,u]}export function g(t){return{[t]:1}}
```

## prints {"mode":"copy"}: code

```
export const o={["a"]:1,[1]:2,["b c"]:3,["__proto__"]:4,["__proto__"](){}}; export class C{["m"](){} static ["x"]=1; ["constructor"](){} static ["prototype"](){} ["#constructor"]=1; ["#x"](){} [NaN](){return 1} get [null](){return 2}} export function f({["k"]:v,["__proto__"]:p,[NaN]:n,[null]:u}){return [v,p,n,u]} export function g(NaN){return {[NaN]:1}}
```
