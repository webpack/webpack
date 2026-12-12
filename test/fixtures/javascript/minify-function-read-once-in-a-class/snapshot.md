## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[4,6] {[7,8] const[10,15] name[16,29] =[30,31] ([32,33] )[33,34] =>[35,37] {[38,39] name[42,45] name[46,51] =[52,53] num[54,55] ;[55,56] return[59,65] ([66,67] name[67,71] )[71,72] =>[73,75] ([76,77] name[77,82] _=[83,85] name[86,90] )[90,91] ;[91,92] }[94,95] ;[95,96] const[98,103] name[104,112] =[113,114] ([115,116] )[116,117] =>[118,120] {[121,122] name[125,132] .[132,133] name[133,136] ([136,137] string[137,151|138,150]="static block" )[151,152] ;[152,153] }[155,156] ;[156,157] new[159,162] ([163,164] class[164,169] name[170,175] {[176,177] name[180,185] =[186,187] new[188,191] ([192,193] class[193,198] name[199,204] {[205,206] [[210,211] name[211,224] ([224,225] )[225,226] ([226,227] num[227,228] )[228,229] ][229,230] ([230,231] )[231,232] {[233,234] name[239,246] .[246,247] name[247,250] ([250,251] string[251,256|252,255]="key" )[256,257] ;[257,258] }[262,263] }[266,267] )[267,268] ([268,269] )[269,270] ;[270,271] }[273,274] )[274,275] ([275,276] )[276,277] ;[277,278] class[280,285] name[286,292] {[293,294] name[297,303] {[304,305] name[309,317] ([317,318] )[318,319] ;[319,320] }[323,324] }[326,327] try[329,332] {[333,334] new[337,340] ([341,342] class[342,347] name[348,353] {[354,355] [[359,360] name[360,365] ([365,366] )[366,367] ][367,368] ([368,369] )[369,370] {[371,372] }[372,373] }[376,377] )[377,378] ([378,379] )[379,380] ;[380,381] }[383,384] catch[385,390] ([391,392] name[392,397] )[397,398] {[399,400] name[403,410] .[410,411] name[411,414] ([414,415] name[415,420] .[420,421] name[421,425] )[425,426] ;[426,427] }[429,430] const[432,437] name[438,443] =[444,445] ([446,447] )[447,448] =>[449,451] string[452,458|453,457]="late" ;[458,459] name[461,468] .[468,469] name[469,472] ([472,473] typeof[473,479] name[480,486] )[486,487] ;[487,488] }[489,490] )[490,491] ([491,492] )[492,493] ;[493,494] end=495
```

## parses: tree

```
Program[0,495] sourceType="module"
  body: ExpressionStatement[0,494]
    expression: CallExpression[0,493]
      callee: ArrowFunctionExpression[1,490]
        body: BlockStatement[7,490]
          body[0]: VariableDeclaration[10,96] kind="const"
            declarations: VariableDeclarator[16,95]
              id: Identifier[16,29] name="createCounter"
              init: ArrowFunctionExpression[32,95]
                body: BlockStatement[38,95]
                  body[0]: VariableDeclaration[42,56] kind="let"
                    declarations: VariableDeclarator[46,55]
                      id: Identifier[46,51] name="count"
                      init: Literal[54,55] value=0 raw="0"
                  body[1]: ReturnStatement[59,92]
                    argument: ArrowFunctionExpression[66,91] expression
                      params: Identifier[67,71] name="step"
                      body: AssignmentExpression[77,90] operator="+="
                        left: Identifier[77,82] name="count"
                        right: Identifier[86,90] name="step"
          body[1]: VariableDeclaration[98,157] kind="const"
            declarations: VariableDeclarator[104,156]
              id: Identifier[104,112] name="announce"
              init: ArrowFunctionExpression[115,156]
                body: BlockStatement[121,156]
                  body: ExpressionStatement[125,153]
                    expression: CallExpression[125,152]
                      callee: MemberExpression[125,136]
                        object: Identifier[125,132] name="console"
                        property: Identifier[133,136] name="log"
                      arguments: Literal[137,151] value="static block" raw="\"static block\""
          body[2]: ExpressionStatement[159,278]
            expression: NewExpression[159,277]
              callee: ClassExpression[164,274]
                id: Identifier[170,175] name="Outer"
                body: ClassBody[176,274]
                  body: PropertyDefinition[180,271]
                    key: Identifier[180,185] name="inner"
                    value: NewExpression[188,270]
                      callee: ClassExpression[193,267]
                        id: Identifier[199,204] name="Inner"
                        body: ClassBody[205,267]
                          body: MethodDefinition[210,263] computed kind="method"
                            key: CallExpression[211,229]
                              callee: CallExpression[211,226]
                                callee: Identifier[211,224] name="createCounter"
                              arguments: Literal[227,228] value=1 raw="1"
                            value: FunctionExpression[230,263]
                              body: BlockStatement[233,263]
                                body: ExpressionStatement[239,258]
                                  expression: CallExpression[239,257]
                                    callee: MemberExpression[239,250]
                                      object: Identifier[239,246] name="console"
                                      property: Identifier[247,250] name="log"
                                    arguments: Literal[251,256] value="key" raw="\"key\""
          body[3]: ClassDeclaration[280,327]
            id: Identifier[286,292] name="Holder"
            body: ClassBody[293,327]
              body: StaticBlock[297,324]
                body: ExpressionStatement[309,320]
                  expression: CallExpression[309,319]
                    callee: Identifier[309,317] name="announce"
          body[4]: TryStatement[329,430]
            block: BlockStatement[333,384]
              body: ExpressionStatement[337,381]
                expression: NewExpression[337,380]
                  callee: ClassExpression[342,377]
                    id: Identifier[348,353] name="Early"
                    body: ClassBody[354,377]
                      body: MethodDefinition[359,373] computed kind="method"
                        key: CallExpression[360,367]
                          callee: Identifier[360,365] name="later"
                        value: FunctionExpression[368,373]
                          body: BlockStatement[371,373]
            handler: CatchClause[385,430]
              param: Identifier[392,397] name="error"
              body: BlockStatement[399,430]
                body: ExpressionStatement[403,427]
                  expression: CallExpression[403,426]
                    callee: MemberExpression[403,414]
                      object: Identifier[403,410] name="console"
                      property: Identifier[411,414] name="log"
                    arguments: MemberExpression[415,425]
                      object: Identifier[415,420] name="error"
                      property: Identifier[421,425] name="name"
          body[5]: VariableDeclaration[432,459] kind="const"
            declarations: VariableDeclarator[438,458]
              id: Identifier[438,443] name="later"
              init: ArrowFunctionExpression[446,458] expression
                body: Literal[452,458] value="late" raw="\"late\""
          body[6]: ExpressionStatement[461,488]
            expression: CallExpression[461,487]
              callee: MemberExpression[461,472]
                object: Identifier[461,468] name="console"
                property: Identifier[469,472] name="log"
              arguments: UnaryExpression[473,486] prefix operator="typeof"
                argument: Identifier[480,486] name="Holder"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    const createCounter =
      () => {
        let count = 0;
        return step => count += step;
      };
    const announce =
      () => {
        console.log("static block");
      };
    new class Outer {
      inner=new class Inner {
        [createCounter()(1)]() {
          console.log("key");
        }
      };
    };
    class Holder {
      static {
        announce();
      }
    }
    try {
      new class Early {
        [later()]() {}
      };
    } catch (error) {
      console.log(error.name);
    }
    const later = () => "late";
    console.log(typeof Holder);
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{const createCounter=()=>{let count=0;return step=>count+=step};const announce=()=>{console.log("static block")};new class Outer{inner=new class Inner{[createCounter()(1)](){console.log("key")}}};class Holder{static{announce()}}try{new class Early{[later()](){}}}catch(error){console.log(error.name)}const later=()=>"late";console.log(typeof Holder)})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
{new class{inner=new class{[(()=>{let count=0;return step=>count+=step})()(1)](){console.log("key")}}};class Holder{static{console.log("static block")}}try{new class{[later()](){}}}catch(error){console.log(error.name)}let later=()=>"late";console.log("function")}
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
{new class{inner=new class{[((count=>step=>count+=step))(0)(1)](){console.log(`key`)}}};class Holder{static{console.log(`static block`)}}try{new class{[later()](){}}}catch(error){console.log(error.name)}let later=()=>`late`;console.log(`function`)}
```

## prints {"mode":"copy"}: code

```
(() => {
	const createCounter = () => {
		let count = 0;
		return (step) => (count += step);
	};
	const announce = () => {
		console.log("static block");
	};
	new (class Outer {
		inner = new (class Inner {
			[createCounter()(1)]() {
				console.log("key");
			}
		})();
	})();
	class Holder {
		static {
			announce();
		}
	}
	try {
		new (class Early {
			[later()]() {}
		})();
	} catch (error) {
		console.log(error.name);
	}
	const later = () => "late";
	console.log(typeof Holder);
})();

```
