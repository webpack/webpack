## tokenizes: tokens

```
{[0,1] {[1,2] const[5,10] {[11,12] name[17,19] ,[19,20] name[25,31] :[31,32] name[33,41] ,[41,42] name[47,53] :[53,54] name[55,63] ,[63,64] name[69,77] ,[77,78] name[83,88] ,[88,89] name[94,99] ,[99,100] }[103,104] =[105,106] name[107,122] .[122,123] name[123,126] ([126,127] name[127,131] )[131,132] ;[132,133] const[137,142] {[143,144] name[149,152] ,[152,153] name[158,164] :[164,165] name[166,175] ,[175,176] name[181,190] }[193,194] =[195,196] name[197,212] .[212,213] name[213,216] ([216,217] name[217,221] )[221,222] ;[222,223] const[227,232] {[233,234] name[239,242] ,[242,243] name[248,254] :[254,255] name[256,265] ,[265,266] name[271,280] }[283,284] =[285,286] name[287,302] .[302,303] name[303,306] ([306,307] name[307,339] )[339,340] ;[340,341] const[345,350] {[351,352] name[357,360] ,[360,361] name[366,372] :[372,373] name[374,383] ,[383,384] name[389,398] }[401,402] =[403,404] name[405,438] .[438,439] name[439,442] ([442,443] name[443,475] )[475,476] ;[476,477] }[478,479] }[479,480] end=481
```

## parses: tree

```
Program[0,481] sourceType="module"
  body: BlockStatement[0,480]
    body: BlockStatement[1,479]
      body[0]: VariableDeclaration[5,133] kind="const"
        declarations: VariableDeclarator[11,132]
          id: ObjectPattern[11,104]
            properties[0]: Property[17,19] shorthand kind="init"
              key: Identifier[17,19] name="id"
              value: Identifier[17,19] name="id"
            properties[1]: Property[25,41] kind="init"
              key: Identifier[25,31] name="static"
              value: Identifier[33,41] name="isStatic"
            properties[2]: Property[47,63] kind="init"
              key: Identifier[47,53] name="method"
              value: Identifier[55,63] name="isMethod"
            properties[3]: Property[69,77] shorthand kind="init"
              key: Identifier[69,77] name="methodId"
              value: Identifier[69,77] name="methodId"
            properties[4]: Property[83,88] shorthand kind="init"
              key: Identifier[83,88] name="getId"
              value: Identifier[83,88] name="getId"
            properties[5]: Property[94,99] shorthand kind="init"
              key: Identifier[94,99] name="setId"
              value: Identifier[94,99] name="setId"
          init: CallExpression[107,132]
            callee: MemberExpression[107,126]
              object: Identifier[107,122] name="privateNamesMap"
              property: Identifier[123,126] name="get"
            arguments: Identifier[127,131] name="name"
      body[1]: VariableDeclaration[137,223] kind="const"
        declarations: VariableDeclarator[143,222]
          id: ObjectPattern[143,194]
            properties[0]: Property[149,152] shorthand kind="init"
              key: Identifier[149,152] name="id1"
              value: Identifier[149,152] name="id1"
            properties[1]: Property[158,175] kind="init"
              key: Identifier[158,164] name="method"
              value: Identifier[166,175] name="isMethod1"
            properties[2]: Property[181,190] shorthand kind="init"
              key: Identifier[181,190] name="methodId1"
              value: Identifier[181,190] name="methodId1"
          init: CallExpression[197,222]
            callee: MemberExpression[197,216]
              object: Identifier[197,212] name="privateNamesMap"
              property: Identifier[213,216] name="get"
            arguments: Identifier[217,221] name="name"
      body[2]: VariableDeclaration[227,341] kind="const"
        declarations: VariableDeclarator[233,340]
          id: ObjectPattern[233,284]
            properties[0]: Property[239,242] shorthand kind="init"
              key: Identifier[239,242] name="id2"
              value: Identifier[239,242] name="id2"
            properties[1]: Property[248,265] kind="init"
              key: Identifier[248,254] name="method"
              value: Identifier[256,265] name="isMethod2"
            properties[2]: Property[271,280] shorthand kind="init"
              key: Identifier[271,280] name="methodId2"
              value: Identifier[271,280] name="methodId2"
          init: CallExpression[287,340]
            callee: MemberExpression[287,306]
              object: Identifier[287,302] name="privateNamesMap"
              property: Identifier[303,306] name="get"
            arguments: Identifier[307,339] name="bifornCringerMoshedPerplexSawder"
      body[3]: VariableDeclaration[345,477] kind="const"
        declarations: VariableDeclarator[351,476]
          id: ObjectPattern[351,402]
            properties[0]: Property[357,360] shorthand kind="init"
              key: Identifier[357,360] name="id3"
              value: Identifier[357,360] name="id3"
            properties[1]: Property[366,383] kind="init"
              key: Identifier[366,372] name="method"
              value: Identifier[374,383] name="isMethod3"
            properties[2]: Property[389,398] shorthand kind="init"
              key: Identifier[389,398] name="methodId3"
              value: Identifier[389,398] name="methodId3"
          init: CallExpression[405,476]
            callee: MemberExpression[405,442]
              object: Identifier[405,438] name="anodyneCondosMalateOverateRetinol"
              property: Identifier[439,442] name="get"
            arguments: Identifier[443,475] name="bifornCringerMoshedPerplexSawder"
```

## prints {"mode":"beautify"}: code

```
{
  {
    const { id, static: isStatic, method: isMethod, methodId, getId, setId } =
      privateNamesMap.get(name);

    const { id1, method: isMethod1, methodId1 } = privateNamesMap.get(name);

    const { id2, method: isMethod2, methodId2 } =
      privateNamesMap.get(bifornCringerMoshedPerplexSawder);

    const { id3, method: isMethod3, methodId3 } =
      anodyneCondosMalateOverateRetinol.get(bifornCringerMoshedPerplexSawder);
  }
}
```

## prints {"mode":"minify"}: code

```
{{const{id,static:isStatic,method:isMethod,methodId,getId,setId}=privateNamesMap.get(name);const{id1,method:isMethod1,methodId1}=privateNamesMap.get(name);const{id2,method:isMethod2,methodId2}=privateNamesMap.get(bifornCringerMoshedPerplexSawder);const{id3,method:isMethod3,methodId3}=anodyneCondosMalateOverateRetinol.get(bifornCringerMoshedPerplexSawder)}}
```

## prints {"mode":"copy"}: code

```
{{
  const {
    id,
    static: isStatic,
    method: isMethod,
    methodId,
    getId,
    setId,
  } = privateNamesMap.get(name);

  const {
    id1,
    method: isMethod1,
    methodId1
  } = privateNamesMap.get(name);

  const {
    id2,
    method: isMethod2,
    methodId2
  } = privateNamesMap.get(bifornCringerMoshedPerplexSawder);

  const {
    id3,
    method: isMethod3,
    methodId3
  } = anodyneCondosMalateOverateRetinol.get(bifornCringerMoshedPerplexSawder);
}}

```
