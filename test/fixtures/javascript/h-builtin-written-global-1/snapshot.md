## tokenizes: tokens

```
name[0,10] .[10,11] name[11,17] =[18,19] class[20,25] {[26,27] name[29,40] ([40,41] name[41,42] )[42,43] {[44,45] this[48,52] .[52,53] name[53,54] =[55,56] name[57,58] ;[58,59] }[61,62] }[63,64] ;[64,65] name[66,76] [[76,77] string[77,84|78,83]="Error" ][84,85] =[86,87] class[88,93] {[94,95] name[97,108] ([108,109] name[109,110] )[110,111] {[112,113] this[116,120] .[120,121] name[121,122] =[123,124] name[125,126] ;[126,127] }[129,130] }[131,132] ;[132,133] function[134,142] name[143,147] ([147,148] name[148,149] ,[149,150] name[151,152] )[152,153] {[154,155] return[157,163] [[164,165] new[165,168] name[169,175] ([175,176] name[176,177] +/-[178,179] name[180,181] )[181,182] .[182,183] name[183,184] ,[184,185] new[186,189] name[190,196] ([196,197] string[197,201|198,200]="ab" )[201,202] .[202,203] name[203,204] ,[204,205] new[206,209] name[210,215] ([215,216] name[216,217] )[217,218] .[218,219] name[219,220] ][220,221] ;[221,222] }[223,224] name[225,232] .[232,233] name[233,236] ([236,237] name[237,241] ([241,242] string[242,245|243,244]="x" ,[245,246] string[247,250|248,249]="y" )[250,251] .[251,252] name[252,256] ([256,257] )[257,258] )[258,259] ;[259,260] end=261
```

## parses: tree

```
Program[0,261] sourceType="module"
  body[0]: ExpressionStatement[0,65]
    expression: AssignmentExpression[0,64] operator="="
      left: MemberExpression[0,17]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,17] name="RegExp"
      right: ClassExpression[20,64]
        body: ClassBody[26,64]
          body: MethodDefinition[29,62] kind="constructor"
            key: Identifier[29,40] name="constructor"
            value: FunctionExpression[40,62]
              params: Identifier[41,42] name="p"
              body: BlockStatement[44,62]
                body: ExpressionStatement[48,59]
                  expression: AssignmentExpression[48,58] operator="="
                    left: MemberExpression[48,54]
                      object: ThisExpression[48,52]
                      property: Identifier[53,54] name="p"
                    right: Identifier[57,58] name="p"
  body[1]: ExpressionStatement[66,133]
    expression: AssignmentExpression[66,132] operator="="
      left: MemberExpression[66,85] computed
        object: Identifier[66,76] name="globalThis"
        property: Literal[77,84] value="Error" raw="\"Error\""
      right: ClassExpression[88,132]
        body: ClassBody[94,132]
          body: MethodDefinition[97,130] kind="constructor"
            key: Identifier[97,108] name="constructor"
            value: FunctionExpression[108,130]
              params: Identifier[109,110] name="m"
              body: BlockStatement[112,130]
                body: ExpressionStatement[116,127]
                  expression: AssignmentExpression[116,126] operator="="
                    left: MemberExpression[116,122]
                      object: ThisExpression[116,120]
                      property: Identifier[121,122] name="m"
                    right: Identifier[125,126] name="m"
  body[2]: FunctionDeclaration[134,224]
    id: Identifier[143,147] name="make"
    params[0]: Identifier[148,149] name="a"
    params[1]: Identifier[151,152] name="b"
    body: BlockStatement[154,224]
      body: ReturnStatement[157,222]
        argument: ArrayExpression[164,221]
          elements[0]: MemberExpression[165,184]
            object: NewExpression[165,182]
              callee: Identifier[169,175] name="RegExp"
              arguments: BinaryExpression[176,181] operator="+"
                left: Identifier[176,177] name="a"
                right: Identifier[180,181] name="b"
            property: Identifier[183,184] name="p"
          elements[1]: MemberExpression[186,204]
            object: NewExpression[186,202]
              callee: Identifier[190,196] name="RegExp"
              arguments: Literal[197,201] value="ab" raw="\"ab\""
            property: Identifier[203,204] name="p"
          elements[2]: MemberExpression[206,220]
            object: NewExpression[206,218]
              callee: Identifier[210,215] name="Error"
              arguments: Identifier[216,217] name="a"
            property: Identifier[219,220] name="m"
  body[3]: ExpressionStatement[225,260]
    expression: CallExpression[225,259]
      callee: MemberExpression[225,236]
        object: Identifier[225,232] name="console"
        property: Identifier[233,236] name="log"
      arguments: CallExpression[237,258]
        callee: MemberExpression[237,256]
          object: CallExpression[237,251]
            callee: Identifier[237,241] name="make"
            arguments[0]: Literal[242,245] value="x" raw="\"x\""
            arguments[1]: Literal[247,250] value="y" raw="\"y\""
          property: Identifier[252,256] name="join"
```

## prints {"mode":"beautify"}: code

```
globalThis.RegExp =
  class {
    constructor(p) {
      this.p = p;
    }
  };
globalThis["Error"] =
  class {
    constructor(m) {
      this.m = m;
    }
  };
function make(a, b) {
  return [new RegExp(a + b).p, new RegExp("ab").p, new Error(a).m];
}
console.log(make("x", "y").join());
```

## prints {"mode":"minify"}: code

```
globalThis.RegExp=class{constructor(p){this.p=p}};globalThis["Error"]=class{constructor(m){this.m=m}};function make(a,b){return[new RegExp(a+b).p,new RegExp("ab").p,new Error(a).m]}console.log(make("x","y").join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
globalThis.RegExp=class{constructor(p){this.p=p}},globalThis.Error=class{constructor(m){this.m=m}};function make(a,b){return[new RegExp(a+b).p,new RegExp("ab").p,new Error(a).m]}console.log(make("x","y").join());
```

## prints {"mode":"copy"}: code

```
globalThis.RegExp = class {
	constructor(p) {
		this.p = p;
	}
};
globalThis["Error"] = class {
	constructor(m) {
		this.m = m;
	}
};
function make(a, b) {
	return [new RegExp(a + b).p, new RegExp("ab").p, new Error(a).m];
}
console.log(make("x", "y").join());

```
