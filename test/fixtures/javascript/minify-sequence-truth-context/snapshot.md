## tokenizes: tokens

```
function[0,8] name[9,22] ([22,23] name[23,29] ,[29,30] name[31,36] ,[36,37] name[38,41] )[41,42] {[43,44] if[46,48] ([49,50] ([50,51] name[51,57] ([57,58] )[58,59] ,[59,60] !/~[61,62] !/~[62,63] name[63,68] )[68,69] )[69,70] {[71,72] try[75,78] {[79,80] name[81,84] ([84,85] )[85,86] ;[86,87] }[88,89] catch[90,95] ([96,97] name[97,102] )[102,103] {[104,105] throw[106,111] name[112,117] ;[117,118] }[119,120] }[122,123] }[124,125] function[126,134] name[135,148] ([148,149] name[149,155] ,[155,156] name[157,162] )[162,163] {[164,165] return[167,173] name[174,180] ([180,181] )[181,182] ,[182,183] !/~[184,185] !/~[185,186] name[186,191] ;[191,192] }[193,194] function[195,203] name[204,216] ([216,217] name[217,223] ,[223,224] name[225,230] )[230,231] {[232,233] return[235,241] !/~[242,243] !/~[243,244] name[244,249] ,[249,250] name[251,257] ([257,258] )[258,259] ;[259,260] }[261,262] end=263
```

## parses: tree

```
Program[0,263] sourceType="module"
  body[0]: FunctionDeclaration[0,125]
    id: Identifier[9,22] name="sequenceTruth"
    params[0]: Identifier[23,29] name="prefix"
    params[1]: Identifier[31,36] name="value"
    params[2]: Identifier[38,41] name="yes"
    body: BlockStatement[43,125]
      body: IfStatement[46,123]
        test: SequenceExpression[51,68]
          expressions[0]: CallExpression[51,59]
            callee: Identifier[51,57] name="prefix"
          expressions[1]: UnaryExpression[61,68] prefix operator="!"
            argument: UnaryExpression[62,68] prefix operator="!"
              argument: Identifier[63,68] name="value"
        consequent: BlockStatement[71,123]
          body: TryStatement[75,120]
            block: BlockStatement[79,89]
              body: ExpressionStatement[81,87]
                expression: CallExpression[81,86]
                  callee: Identifier[81,84] name="yes"
            handler: CatchClause[90,120]
              param: Identifier[97,102] name="error"
              body: BlockStatement[104,120]
                body: ThrowStatement[106,118]
                  argument: Identifier[112,117] name="error"
  body[1]: FunctionDeclaration[126,194]
    id: Identifier[135,148] name="sequenceValue"
    params[0]: Identifier[149,155] name="prefix"
    params[1]: Identifier[157,162] name="value"
    body: BlockStatement[164,194]
      body: ReturnStatement[167,192]
        argument: SequenceExpression[174,191]
          expressions[0]: CallExpression[174,182]
            callee: Identifier[174,180] name="prefix"
          expressions[1]: UnaryExpression[184,191] prefix operator="!"
            argument: UnaryExpression[185,191] prefix operator="!"
              argument: Identifier[186,191] name="value"
  body[2]: FunctionDeclaration[195,262]
    id: Identifier[204,216] name="earlierValue"
    params[0]: Identifier[217,223] name="prefix"
    params[1]: Identifier[225,230] name="value"
    body: BlockStatement[232,262]
      body: ReturnStatement[235,260]
        argument: SequenceExpression[242,259]
          expressions[0]: UnaryExpression[242,249] prefix operator="!"
            argument: UnaryExpression[243,249] prefix operator="!"
              argument: Identifier[244,249] name="value"
          expressions[1]: CallExpression[251,259]
            callee: Identifier[251,257] name="prefix"
```

## prints {"mode":"beautify"}: code

```
function sequenceTruth(prefix, value, yes) {
  if (prefix(), !!value) {
    try {
      yes();
    } catch (error) {
      throw error;
    }
  }
}
function sequenceValue(prefix, value) {
  return prefix(), !!value;
}
function earlierValue(prefix, value) {
  return !!value, prefix();
}
```

## prints {"mode":"minify"}: code

```
function sequenceTruth(prefix,value,yes){if(prefix(),!!value){try{yes()}catch(error){throw error}}}function sequenceValue(prefix,value){return prefix(),!!value}function earlierValue(prefix,value){return!!value,prefix()}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function sequenceTruth(prefix,value,yes){if(prefix(),value)try{yes()}catch(error){throw error}}function sequenceValue(prefix,value){return prefix(),!!value}function earlierValue(prefix,value){return prefix()}
```

## prints {"mode":"minify","compress":{"conditionals":false},"mangle":false}: code

```
function sequenceTruth(prefix,value,yes){if(prefix(),!!value)try{yes()}catch(error){throw error}}function sequenceValue(prefix,value){return prefix(),!!value}function earlierValue(prefix,value){return prefix()}
```

## prints {"mode":"minify","compress":false,"mangle":false}: code

```
function sequenceTruth(prefix,value,yes){if(prefix(),!!value){try{yes()}catch(error){throw error}}}function sequenceValue(prefix,value){return prefix(),!!value}function earlierValue(prefix,value){return!!value,prefix()}
```

## prints {"mode":"copy"}: code

```
function sequenceTruth(prefix, value, yes) {
	if ((prefix(), !!value)) {
		try { yes(); } catch (error) { throw error; }
	}
}
function sequenceValue(prefix, value) {
	return prefix(), !!value;
}
function earlierValue(prefix, value) {
	return !!value, prefix();
}

```
