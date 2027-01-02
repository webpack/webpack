## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] class[16,21] name[22,23] extends[24,31] function[32,40] ([41,42] )[42,43] {[44,45] }[45,46] {[47,48] }[48,49] class[51,56] name[57,58] extends[59,66] class[67,72] {[73,74] }[74,75] {[76,77] }[77,78] class[80,85] name[86,87] extends[88,95] class[96,101] {[102,103] [[106,107] name[107,114] .[114,115] name[115,118] ([118,119] string[119,125|120,124]="kept" )[125,126] ][126,127] ([127,128] )[128,129] {[130,131] }[131,132] }[134,135] {[136,137] }[137,138] try[140,143] {[144,145] class[148,153] name[154,155] extends[156,163] function[164,172] *[172,173] ([174,175] )[175,176] {[177,178] }[178,179] {[180,181] }[181,182] }[184,185] catch[186,191] ([192,193] name[193,194] )[194,195] {[196,197] name[200,207] .[207,208] name[208,211] ([211,212] name[212,213] .[213,214] name[214,218] )[218,219] ;[219,220] }[222,223] try[225,228] {[229,230] class[233,238] name[239,240] extends[241,248] ([249,250] ([250,251] )[251,252] =>[253,255] num[256,257] )[257,258] {[259,260] }[260,261] }[263,264] catch[265,270] ([271,272] name[272,273] )[273,274] {[275,276] name[279,286] .[286,287] name[287,290] ([290,291] name[291,292] .[292,293] name[293,297] )[297,298] ;[298,299] }[301,302] }[303,304] )[304,305] ([305,306] )[306,307] ;[307,308] end=309
```

## parses: tree

```
Program[0,309] sourceType="module"
  body: ExpressionStatement[0,308]
    expression: CallExpression[0,307]
      callee: FunctionExpression[1,304]
        body: BlockStatement[13,304]
          body[0]: ClassDeclaration[16,49]
            id: Identifier[22,23] name="A"
            superClass: FunctionExpression[32,46]
              body: BlockStatement[44,46]
            body: ClassBody[47,49]
          body[1]: ClassDeclaration[51,78]
            id: Identifier[57,58] name="B"
            superClass: ClassExpression[67,75]
              body: ClassBody[73,75]
            body: ClassBody[76,78]
          body[2]: ClassDeclaration[80,138]
            id: Identifier[86,87] name="C"
            superClass: ClassExpression[96,135]
              body: ClassBody[102,135]
                body: MethodDefinition[106,132] computed kind="method"
                  key: CallExpression[107,126]
                    callee: MemberExpression[107,118]
                      object: Identifier[107,114] name="console"
                      property: Identifier[115,118] name="log"
                    arguments: Literal[119,125] value="kept" raw="\"kept\""
                  value: FunctionExpression[127,132]
                    body: BlockStatement[130,132]
            body: ClassBody[136,138]
          body[3]: TryStatement[140,223]
            block: BlockStatement[144,185]
              body: ClassDeclaration[148,182]
                id: Identifier[154,155] name="D"
                superClass: FunctionExpression[164,179] generator
                  body: BlockStatement[177,179]
                body: ClassBody[180,182]
            handler: CatchClause[186,223]
              param: Identifier[193,194] name="e"
              body: BlockStatement[196,223]
                body: ExpressionStatement[200,220]
                  expression: CallExpression[200,219]
                    callee: MemberExpression[200,211]
                      object: Identifier[200,207] name="console"
                      property: Identifier[208,211] name="log"
                    arguments: MemberExpression[212,218]
                      object: Identifier[212,213] name="e"
                      property: Identifier[214,218] name="name"
          body[4]: TryStatement[225,302]
            block: BlockStatement[229,264]
              body: ClassDeclaration[233,261]
                id: Identifier[239,240] name="E"
                superClass: ArrowFunctionExpression[250,257] expression
                  body: Literal[256,257] value=1 raw="1"
                body: ClassBody[259,261]
            handler: CatchClause[265,302]
              param: Identifier[272,273] name="e"
              body: BlockStatement[275,302]
                body: ExpressionStatement[279,299]
                  expression: CallExpression[279,298]
                    callee: MemberExpression[279,290]
                      object: Identifier[279,286] name="console"
                      property: Identifier[287,290] name="log"
                    arguments: MemberExpression[291,297]
                      object: Identifier[291,292] name="e"
                      property: Identifier[293,297] name="name"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    class A extends function () {} {}
    class B extends class {} {}
    class C extends class {
      [console.log("kept")]() {}
    } {}
    try {
      class D extends function* () {} {}
    } catch (e) {
      console.log(e.name);
    }
    try {
      class E extends(() => 1){}
    } catch (e) {
      console.log(e.name);
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){class A extends function(){}{}class B extends class{}{}class C extends class{[console.log("kept")](){}}{}try{class D extends function*(){}{}}catch(e){console.log(e.name)}try{class E extends(()=>1){}}catch(e){console.log(e.name)}})();
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_conversions":false},"mangle":false}: code

```
(class{[console.log("kept")](){}});try{class D extends function*(){}{}}catch(e){console.log(e.name)}try{class E extends(()=>1){}}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(class{[console.log("kept")](){}});try{class D extends function*(){}{}}catch(e){console.log(e.name)}try{class E extends(()=>1){}}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
(function () {
	class A extends function () {} {}
	class B extends class {} {}
	class C extends class {
		[console.log("kept")]() {}
	} {}
	try {
		class D extends function* () {} {}
	} catch (e) {
		console.log(e.name);
	}
	try {
		class E extends (() => 1) {}
	} catch (e) {
		console.log(e.name);
	}
})();

```
