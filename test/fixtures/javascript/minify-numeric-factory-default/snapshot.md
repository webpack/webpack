## tokenizes: tokens

```
export[0,6] function[7,15] name[16,20] ([20,21] name[21,26] =[27,28] ([29,30] ([30,31] )[31,32] =>[33,35] {[36,37] name[39,42] name[43,48] =[49,50] num[51,52] ;[52,53] return[55,61] name[62,68] =>[69,71] name[72,77] _=[78,80] name[81,87] ;[87,88] }[89,90] )[90,91] ([91,92] )[92,93] )[93,94] {[95,96] return[98,104] name[105,110] ;[110,111] }[112,113] end=114
```

## parses: tree

```
Program[0,114] sourceType="module"
  body: ExportNamedDeclaration[0,113]
    declaration: FunctionDeclaration[7,113]
      id: Identifier[16,20] name="make"
      params: AssignmentPattern[21,93]
        left: Identifier[21,26] name="value"
        right: CallExpression[29,93]
          callee: ArrowFunctionExpression[30,90]
            body: BlockStatement[36,90]
              body[0]: VariableDeclaration[39,53] kind="let"
                declarations: VariableDeclarator[43,52]
                  id: Identifier[43,48] name="count"
                  init: Literal[51,52] value=0 raw="0"
              body[1]: ReturnStatement[55,88]
                argument: ArrowFunctionExpression[62,87] expression
                  params: Identifier[62,68] name="amount"
                  body: AssignmentExpression[72,87] operator="+="
                    left: Identifier[72,77] name="count"
                    right: Identifier[81,87] name="amount"
      body: BlockStatement[95,113]
        body: ReturnStatement[98,111]
          argument: Identifier[105,110] name="value"
```

## prints {"mode":"beautify"}: code

```
export function make(
  value =
    (
      () => {
        let count = 0;
        return (amount) => count += amount;
      }
    )()
) {
  return value;
}
```

## prints {"mode":"minify"}: code

```
export function make(value=(()=>{let count=0;return amount=>count+=amount})()){return value}
```

## prints {"mode":"minify","module":true,"compress":{"defaults":true,"passes":2,"arguments":false,"arrows":false,"booleans":false,"booleans_as_integers":false,"collapse_vars":false,"comparisons":false,"computed_props":false,"conditionals":false,"dead_code":false,"directives":false,"drop_console":false,"drop_debugger":false,"evaluate":false,"expression":false,"hoist_funs":false,"hoist_props":false,"hoist_vars":false,"if_return":false,"join_vars":false,"keep_classnames":false,"keep_fargs":false,"keep_fnames":false,"keep_infinity":false,"loops":false,"negate_iife":false,"properties":false,"reduce_funcs":false,"reduce_vars":false,"side_effects":false,"switches":false,"typeofs":false,"unsafe":false,"unsafe_arrows":false,"unsafe_comps":false,"unsafe_Function":false,"unsafe_math":false,"unsafe_symbols":false,"unsafe_methods":false,"unsafe_proto":false,"unsafe_regexp":false,"unsafe_undefined":false,"unused":false},"mangle":false}: code

```
export function make(value=(count=>amount=>count+=amount)(0)){return value}
```

## prints {"mode":"minify","module":true,"compress":{"defaults":true,"passes":2,"arguments":false,"arrows":false,"booleans":false,"booleans_as_integers":false,"collapse_vars":false,"comparisons":false,"computed_props":false,"conditionals":false,"dead_code":false,"directives":false,"drop_console":false,"drop_debugger":false,"evaluate":false,"expression":false,"hoist_funs":false,"hoist_props":false,"hoist_vars":false,"if_return":false,"join_vars":false,"keep_classnames":false,"keep_fargs":false,"keep_fnames":false,"keep_infinity":false,"loops":false,"negate_iife":false,"properties":false,"reduce_funcs":false,"reduce_vars":false,"side_effects":false,"switches":false,"typeofs":false,"unsafe":false,"unsafe_arrows":false,"unsafe_comps":false,"unsafe_Function":false,"unsafe_math":false,"unsafe_symbols":false,"unsafe_methods":false,"unsafe_proto":false,"unsafe_regexp":false,"unsafe_undefined":false,"unused":false,"inline":false},"mangle":false}: code

```
export function make(value=(()=>{let count=0;return amount=>count+=amount})()){return value}
```

## prints {"mode":"copy"}: code

```
export function make(value = (() => {
	let count = 0;
	return amount => count += amount;
})()) {
	return value;
}

```
