## tokenizes: tokens

```
export[0,6] const[7,12] name[13,21] =[22,23] ([24,25] function[25,33] ([34,35] )[35,36] {[37,38] name[40,43] name[44,49] =[50,51] num[52,53] ;[53,54] return[56,62] ([63,64] )[64,65] =>[66,68] [[69,70] name[70,75] ,[75,76] name[77,86] .[86,87] name[87,93] ][93,94] ;[94,95] }[96,97] )[97,98] ([98,99] )[99,100] ;[100,101] export[102,108] const[109,114] name[115,124] =[125,126] ([127,128] ([128,129] )[129,130] =>[131,133] {[134,135] const[137,142] name[143,148] =[149,150] num[151,152] ;[152,153] return[155,161] name[162,168] =>[169,171] name[172,177] _=[178,180] name[181,187] ;[187,188] }[189,190] )[190,191] ([191,192] )[192,193] ;[193,194] export[195,201] const[202,207] name[208,216] =[217,218] ([219,220] ([220,221] )[221,222] =>[223,225] {[226,227] name[229,232] name[233,238] =[239,240] num[241,242] ;[242,243] name[245,248] name[249,254] =[255,256] num[257,258] ;[258,259] return[261,267] name[268,274] =>[275,277] name[278,283] _=[284,286] name[287,293] +/-[294,295] name[296,301] ;[301,302] }[303,304] )[304,305] ([305,306] )[306,307] ;[307,308] export[309,315] const[316,321] name[322,335] =[336,337] ([338,339] )[339,340] =>[341,343] {[344,345] name[347,350] name[351,356] =[357,358] num[359,360] ;[360,361] return[363,369] name[370,376] =>[377,379] name[380,385] _=[386,388] name[389,395] ;[395,396] }[397,398] ;[398,399] export[400,406] const[407,412] name[413,426] =[427,428] name[429,442] ([442,443] )[443,444] ;[444,445] export[446,452] const[453,458] name[459,468] =[469,470] ([471,472] ([472,473] )[473,474] =>[475,477] {[478,479] name[481,484] name[485,490] =[491,492] num[493,494] ;[494,495] return[497,503] ([504,505] )[505,506] =>[507,509] name[510,514] ([514,515] string[515,527|516,526]="value += 1" )[527,528] ;[528,529] }[530,531] )[531,532] ([532,533] )[533,534] ;[534,535] end=536
```

## parses: tree

```
Program[0,536] sourceType="module"
  body[0]: ExportNamedDeclaration[0,101]
    declaration: VariableDeclaration[7,101] kind="const"
      declarations: VariableDeclarator[13,100]
        id: Identifier[13,21] name="observed"
        init: CallExpression[24,100]
          callee: FunctionExpression[25,97]
            body: BlockStatement[37,97]
              body[0]: VariableDeclaration[40,54] kind="let"
                declarations: VariableDeclarator[44,53]
                  id: Identifier[44,49] name="value"
                  init: Literal[52,53] value=0 raw="0"
              body[1]: ReturnStatement[56,95]
                argument: ArrowFunctionExpression[63,94] expression
                  body: ArrayExpression[69,94]
                    elements[0]: Identifier[70,75] name="value"
                    elements[1]: MemberExpression[77,93]
                      object: Identifier[77,86] name="arguments"
                      property: Identifier[87,93] name="length"
  body[1]: ExportNamedDeclaration[102,194]
    declaration: VariableDeclaration[109,194] kind="const"
      declarations: VariableDeclarator[115,193]
        id: Identifier[115,124] name="immutable"
        init: CallExpression[127,193]
          callee: ArrowFunctionExpression[128,190]
            body: BlockStatement[134,190]
              body[0]: VariableDeclaration[137,153] kind="const"
                declarations: VariableDeclarator[143,152]
                  id: Identifier[143,148] name="value"
                  init: Literal[151,152] value=0 raw="0"
              body[1]: ReturnStatement[155,188]
                argument: ArrowFunctionExpression[162,187] expression
                  params: Identifier[162,168] name="amount"
                  body: AssignmentExpression[172,187] operator="+="
                    left: Identifier[172,177] name="value"
                    right: Identifier[181,187] name="amount"
  body[2]: ExportNamedDeclaration[195,308]
    declaration: VariableDeclaration[202,308] kind="const"
      declarations: VariableDeclarator[208,307]
        id: Identifier[208,216] name="multiple"
        init: CallExpression[219,307]
          callee: ArrowFunctionExpression[220,304]
            body: BlockStatement[226,304]
              body[0]: VariableDeclaration[229,243] kind="let"
                declarations: VariableDeclarator[233,242]
                  id: Identifier[233,238] name="value"
                  init: Literal[241,242] value=0 raw="0"
              body[1]: VariableDeclaration[245,259] kind="let"
                declarations: VariableDeclarator[249,258]
                  id: Identifier[249,254] name="other"
                  init: Literal[257,258] value=2 raw="2"
              body[2]: ReturnStatement[261,302]
                argument: ArrowFunctionExpression[268,301] expression
                  params: Identifier[268,274] name="amount"
                  body: AssignmentExpression[278,301] operator="+="
                    left: Identifier[278,283] name="value"
                    right: BinaryExpression[287,301] operator="+"
                      left: Identifier[287,293] name="amount"
                      right: Identifier[296,301] name="other"
  body[3]: ExportNamedDeclaration[309,399]
    declaration: VariableDeclaration[316,399] kind="const"
      declarations: VariableDeclarator[322,398]
        id: Identifier[322,335] name="publicFactory"
        init: ArrowFunctionExpression[338,398]
          body: BlockStatement[344,398]
            body[0]: VariableDeclaration[347,361] kind="let"
              declarations: VariableDeclarator[351,360]
                id: Identifier[351,356] name="value"
                init: Literal[359,360] value=0 raw="0"
            body[1]: ReturnStatement[363,396]
              argument: ArrowFunctionExpression[370,395] expression
                params: Identifier[370,376] name="amount"
                body: AssignmentExpression[380,395] operator="+="
                  left: Identifier[380,385] name="value"
                  right: Identifier[389,395] name="amount"
  body[4]: ExportNamedDeclaration[400,445]
    declaration: VariableDeclaration[407,445] kind="const"
      declarations: VariableDeclarator[413,444]
        id: Identifier[413,426] name="publicCounter"
        init: CallExpression[429,444]
          callee: Identifier[429,442] name="publicFactory"
  body[5]: ExportNamedDeclaration[446,535]
    declaration: VariableDeclaration[453,535] kind="const"
      declarations: VariableDeclarator[459,534]
        id: Identifier[459,468] name="reflected"
        init: CallExpression[471,534]
          callee: ArrowFunctionExpression[472,531]
            body: BlockStatement[478,531]
              body[0]: VariableDeclaration[481,495] kind="let"
                declarations: VariableDeclarator[485,494]
                  id: Identifier[485,490] name="value"
                  init: Literal[493,494] value=0 raw="0"
              body[1]: ReturnStatement[497,529]
                argument: ArrowFunctionExpression[504,528] expression
                  body: CallExpression[510,528]
                    callee: Identifier[510,514] name="eval"
                    arguments: Literal[515,527] value="value += 1" raw="\"value += 1\""
```

## prints {"mode":"beautify"}: code

```
export const observed =
  function () {
    let value = 0;
    return () => [value, arguments.length];
  }();
export const immutable =
  (
    () => {
      const value = 0;
      return (amount) => value += amount;
    }
  )();
export const multiple =
  (
    () => {
      let value = 0;
      let other = 2;
      return (amount) => value += amount + other;
    }
  )();
export const publicFactory = () => {
  let value = 0;
  return (amount) => value += amount;
};
export const publicCounter = publicFactory();
export const reflected =
  (
    () => {
      let value = 0;
      return () => eval("value += 1");
    }
  )();
```

## prints {"mode":"minify"}: code

```
export const observed=function(){let value=0;return()=>[value,arguments.length]}();export const immutable=(()=>{const value=0;return amount=>value+=amount})();export const multiple=(()=>{let value=0;let other=2;return amount=>value+=amount+other})();export const publicFactory=()=>{let value=0;return amount=>value+=amount};export const publicCounter=publicFactory();export const reflected=(()=>{let value=0;return()=>eval("value += 1")})();
```

## prints {"mode":"minify","module":true,"compress":{"defaults":true,"passes":2,"arguments":false,"arrows":false,"booleans":false,"booleans_as_integers":false,"collapse_vars":false,"comparisons":false,"computed_props":false,"conditionals":false,"dead_code":false,"directives":false,"drop_console":false,"drop_debugger":false,"evaluate":false,"expression":false,"hoist_funs":false,"hoist_props":false,"hoist_vars":false,"if_return":false,"join_vars":false,"keep_classnames":false,"keep_fargs":false,"keep_fnames":false,"keep_infinity":false,"loops":false,"negate_iife":false,"properties":false,"reduce_funcs":false,"reduce_vars":false,"side_effects":false,"switches":false,"typeofs":false,"unsafe":false,"unsafe_arrows":false,"unsafe_comps":false,"unsafe_Function":false,"unsafe_math":false,"unsafe_symbols":false,"unsafe_methods":false,"unsafe_proto":false,"unsafe_regexp":false,"unsafe_undefined":false,"unused":false},"mangle":false}: code

```
export const observed=function(){let value=0;return()=>[0,arguments.length]}();export const immutable=(()=>{const value=0;return amount=>value+=amount})();export const multiple=(()=>{let value=0;let other=2;return amount=>value+=amount+2})();export const publicFactory=()=>{let value=0;return amount=>value+=amount};export const publicCounter=publicFactory();export const reflected=(()=>{let value=0;return()=>eval("value += 1")})();
```

## prints {"mode":"minify","module":true,"compress":{"defaults":true,"passes":2,"arguments":false,"arrows":false,"booleans":false,"booleans_as_integers":false,"collapse_vars":false,"comparisons":false,"computed_props":false,"conditionals":false,"dead_code":false,"directives":false,"drop_console":false,"drop_debugger":false,"evaluate":false,"expression":false,"hoist_funs":false,"hoist_props":false,"hoist_vars":false,"if_return":false,"join_vars":false,"keep_classnames":false,"keep_fargs":false,"keep_fnames":false,"keep_infinity":false,"loops":false,"negate_iife":false,"properties":false,"reduce_funcs":false,"reduce_vars":false,"side_effects":false,"switches":false,"typeofs":false,"unsafe":false,"unsafe_arrows":false,"unsafe_comps":false,"unsafe_Function":false,"unsafe_math":false,"unsafe_symbols":false,"unsafe_methods":false,"unsafe_proto":false,"unsafe_regexp":false,"unsafe_undefined":false,"unused":false,"inline":false},"mangle":false}: code

```
export const observed=function(){let value=0;return()=>[0,arguments.length]}();export const immutable=(()=>{const value=0;return amount=>value+=amount})();export const multiple=(()=>{let value=0;let other=2;return amount=>value+=amount+2})();export const publicFactory=()=>{let value=0;return amount=>value+=amount};export const publicCounter=publicFactory();export const reflected=(()=>{let value=0;return()=>eval("value += 1")})();
```

## prints {"mode":"copy"}: code

```
export const observed = (function () {
	let value = 0;
	return () => [value, arguments.length];
})();
export const immutable = (() => {
	const value = 0;
	return amount => value += amount;
})();
export const multiple = (() => {
	let value = 0;
	let other = 2;
	return amount => value += amount + other;
})();
export const publicFactory = () => {
	let value = 0;
	return amount => value += amount;
};
export const publicCounter = publicFactory();
export const reflected = (() => {
	let value = 0;
	return () => eval("value += 1");
})();

```
