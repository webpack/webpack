## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,26] ([26,27] )[27,28] {[29,30] name[33,40] .[40,41] name[41,44] ([44,45] this[45,49] .[49,50] name[50,51] )[51,52] ;[52,53] }[55,56] ([58,59] function[59,67] ([68,69] )[69,70] {[71,72] var[75,78] name[79,80] =[81,82] {[83,84] name[85,86] :[86,87] string[88,94|89,93]="PASS" ,[94,95] name[96,97] :[97,98] name[99,100] }[101,102] ;[102,103] name[106,107] .[107,108] name[108,109] ([109,110] )[110,111] ;[111,112] }[114,115] )[115,116] ([116,117] )[117,118] ;[118,119] ([121,122] function[122,130] ([131,132] )[132,133] {[134,135] var[138,141] name[142,143] =[144,145] [[146,147] string[147,153|148,152]="PASS" ,[153,154] function[155,163] ([164,165] )[165,166] {[167,168] name[169,176] .[176,177] name[177,180] ([180,181] this[181,185] [[185,186] num[186,187] ][187,188] )[188,189] ;[189,190] }[191,192] ][192,193] ;[193,194] name[197,198] [[198,199] num[199,200] ][200,201] ([201,202] )[202,203] ;[203,204] }[206,207] )[207,208] ([208,209] )[209,210] ;[210,211] ([213,214] function[214,222] ([223,224] )[224,225] {[226,227] name[230,233] name[234,235] =[236,237] num[238,239] ;[239,240] name[243,250] .[250,251] name[251,254] ([254,255] name[255,256] )[256,257] ;[257,258] }[260,261] )[261,262] ([262,263] )[263,264] ;[264,265] ([267,268] function[268,276] ([277,278] )[278,279] {[280,281] var[284,287] name[288,292] =[293,294] num[295,296] ;[296,297] name[300,307] .[307,308] name[308,311] ([311,312] name[312,316] ,[316,317] typeof[318,324] name[325,329] )[329,330] ;[330,331] }[333,334] )[334,335] ([335,336] )[336,337] ;[337,338] name[340,347] .[347,348] name[348,351] ([351,352] typeof[352,358] name[359,363] ,[363,364] typeof[365,371] name[372,373] )[373,374] ;[374,375] }[376,377] )[377,378] ([378,379] )[379,380] ;[380,381] end=382
```

## parses: tree

```
Program[0,382] sourceType="module"
  body: ExpressionStatement[0,381]
    expression: CallExpression[0,380]
      callee: FunctionExpression[1,377]
        body: BlockStatement[13,377]
          body[0]: FunctionDeclaration[16,56]
            id: Identifier[25,26] name="f"
            body: BlockStatement[29,56]
              body: ExpressionStatement[33,53]
                expression: CallExpression[33,52]
                  callee: MemberExpression[33,44]
                    object: Identifier[33,40] name="console"
                    property: Identifier[41,44] name="log"
                  arguments: MemberExpression[45,51]
                    object: ThisExpression[45,49]
                    property: Identifier[50,51] name="p"
          body[1]: ExpressionStatement[58,119]
            expression: CallExpression[58,118]
              callee: FunctionExpression[59,115]
                body: BlockStatement[71,115]
                  body[0]: VariableDeclaration[75,103] kind="var"
                    declarations: VariableDeclarator[79,102]
                      id: Identifier[79,80] name="o"
                      init: ObjectExpression[83,102]
                        properties[0]: Property[85,94] kind="init"
                          key: Identifier[85,86] name="p"
                          value: Literal[88,94] value="PASS" raw="\"PASS\""
                        properties[1]: Property[96,100] kind="init"
                          key: Identifier[96,97] name="f"
                          value: Identifier[99,100] name="f"
                  body[1]: ExpressionStatement[106,112]
                    expression: CallExpression[106,111]
                      callee: MemberExpression[106,109]
                        object: Identifier[106,107] name="o"
                        property: Identifier[108,109] name="f"
          body[2]: ExpressionStatement[121,211]
            expression: CallExpression[121,210]
              callee: FunctionExpression[122,207]
                body: BlockStatement[134,207]
                  body[0]: VariableDeclaration[138,194] kind="var"
                    declarations: VariableDeclarator[142,193]
                      id: Identifier[142,143] name="a"
                      init: ArrayExpression[146,193]
                        elements[0]: Literal[147,153] value="PASS" raw="\"PASS\""
                        elements[1]: FunctionExpression[155,192]
                          body: BlockStatement[167,192]
                            body: ExpressionStatement[169,190]
                              expression: CallExpression[169,189]
                                callee: MemberExpression[169,180]
                                  object: Identifier[169,176] name="console"
                                  property: Identifier[177,180] name="log"
                                arguments: MemberExpression[181,188] computed
                                  object: ThisExpression[181,185]
                                  property: Literal[186,187] value=0 raw="0"
                  body[1]: ExpressionStatement[197,204]
                    expression: CallExpression[197,203]
                      callee: MemberExpression[197,201] computed
                        object: Identifier[197,198] name="a"
                        property: Literal[199,200] value=1 raw="1"
          body[3]: ExpressionStatement[213,265]
            expression: CallExpression[213,264]
              callee: FunctionExpression[214,261]
                body: BlockStatement[226,261]
                  body[0]: VariableDeclaration[230,240] kind="let"
                    declarations: VariableDeclarator[234,239]
                      id: Identifier[234,235] name="q"
                      init: Literal[238,239] value=1 raw="1"
                  body[1]: ExpressionStatement[243,258]
                    expression: CallExpression[243,257]
                      callee: MemberExpression[243,254]
                        object: Identifier[243,250] name="console"
                        property: Identifier[251,254] name="log"
                      arguments: Identifier[255,256] name="q"
          body[4]: ExpressionStatement[267,338]
            expression: CallExpression[267,337]
              callee: FunctionExpression[268,334]
                body: BlockStatement[280,334]
                  body[0]: VariableDeclaration[284,297] kind="var"
                    declarations: VariableDeclarator[288,296]
                      id: Identifier[288,292] name="kept"
                      init: Literal[295,296] value=2 raw="2"
                  body[1]: ExpressionStatement[300,331]
                    expression: CallExpression[300,330]
                      callee: MemberExpression[300,311]
                        object: Identifier[300,307] name="console"
                        property: Identifier[308,311] name="log"
                      arguments[0]: Identifier[312,316] name="kept"
                      arguments[1]: UnaryExpression[318,329] prefix operator="typeof"
                        argument: Identifier[325,329] name="kept"
          body[5]: ExpressionStatement[340,375]
            expression: CallExpression[340,374]
              callee: MemberExpression[340,351]
                object: Identifier[340,347] name="console"
                property: Identifier[348,351] name="log"
              arguments[0]: UnaryExpression[352,363] prefix operator="typeof"
                argument: Identifier[359,363] name="kept"
              arguments[1]: UnaryExpression[365,373] prefix operator="typeof"
                argument: Identifier[372,373] name="q"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    function f() {
      console.log(this.p);
    }
    (
      function() {
        var o = { p: "PASS", f: f };
        o.f();
      }
    )();
    (
      function() {
        var a =
          [
            "PASS",
            function() {
              console.log(this[0]);
            }
          ];
        a[1]();
      }
    )();
    (
      function() {
        let q = 1;
        console.log(q);
      }
    )();
    (
      function() {
        var kept = 2;
        console.log(kept, typeof kept);
      }
    )();
    console.log(typeof kept, typeof q);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function f(){console.log(this.p)}(function(){var o={p:"PASS",f:f};o.f()})();(function(){var a=["PASS",function(){console.log(this[0])}];a[1]()})();(function(){let q=1;console.log(q)})();(function(){var kept=2;console.log(kept,typeof kept)})();console.log(typeof kept,typeof q)})();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
({p:"PASS",f:function(){console.log(this.p)}}).f();["PASS",function(){console.log(this[0])}][1](),console.log(1),console.log(2,"number"),console.log(typeof kept,typeof q);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
({p:"PASS",f:function(){console.log(this.p)}}).f();["PASS",function(){console.log(this[0])}][1](),console.log(1),console.log(2,"number"),console.log(typeof kept,typeof q);
```

## prints {"mode":"copy"}: code

```
(function () {
	function f() {
		console.log(this.p);
	}
	(function () {
		var o = { p: "PASS", f: f };
		o.f();
	})();
	(function () {
		var a = ["PASS", function () { console.log(this[0]); }];
		a[1]();
	})();
	(function () {
		let q = 1;
		console.log(q);
	})();
	(function () {
		var kept = 2;
		console.log(kept, typeof kept);
	})();
	console.log(typeof kept, typeof q);
})();

```
