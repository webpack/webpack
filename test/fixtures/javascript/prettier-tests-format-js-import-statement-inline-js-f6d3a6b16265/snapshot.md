## tokenizes: tokens

```
import[0,6] name[7,43] name[44,48] string[49,105|50,104]="somethingSuperLongsomethingSuperLongsomethingSuperLong" import[106,112] {[113,114] name[114,151] }[151,152] name[153,157] string[158,214|159,213]="somethingSuperLongsomethingSuperLongsomethingSuperLong" import[215,221] name[222,223] ,[223,224] {[225,226] name[226,263] }[263,264] name[265,269] string[270,326|271,325]="somethingSuperLongsomethingSuperLongsomethingSuperLong" import[327,333] {[334,335] name[335,337] ,[337,338] name[339,376] }[376,377] name[378,382] string[383,439|384,438]="somethingSuperLongsomethingSuperLongsomethingSuperLong" end=440
```

## parses: tree

```
Program[0,440] sourceType="module"
  body[0]: ImportDeclaration[0,105]
    specifiers: ImportDefaultSpecifier[7,43]
      local: Identifier[7,43] name="somethingSuperLongsomethingSuperLong"
    source: Literal[49,105] value="somethingSuperLongsomethingSuperLongsomethingSuperLong" raw="'somethingSuperLongsomethingSuperLongsomethingSuperLong'"
  body[1]: ImportDeclaration[106,214]
    specifiers: ImportSpecifier[114,151]
      imported: Identifier[114,151] name="somethingSuperLongsomethingSuperLong1"
      local: Identifier[114,151] name="somethingSuperLongsomethingSuperLong1"
    source: Literal[158,214] value="somethingSuperLongsomethingSuperLongsomethingSuperLong" raw="'somethingSuperLongsomethingSuperLongsomethingSuperLong'"
  body[2]: ImportDeclaration[215,326]
    specifiers[0]: ImportDefaultSpecifier[222,223]
      local: Identifier[222,223] name="a"
    specifiers[1]: ImportSpecifier[226,263]
      imported: Identifier[226,263] name="somethingSuperLongsomethingSuperLong2"
      local: Identifier[226,263] name="somethingSuperLongsomethingSuperLong2"
    source: Literal[270,326] value="somethingSuperLongsomethingSuperLongsomethingSuperLong" raw="'somethingSuperLongsomethingSuperLongsomethingSuperLong'"
  body[3]: ImportDeclaration[327,439]
    specifiers[0]: ImportSpecifier[335,337]
      imported: Identifier[335,337] name="a2"
      local: Identifier[335,337] name="a2"
    specifiers[1]: ImportSpecifier[339,376]
      imported: Identifier[339,376] name="somethingSuperLongsomethingSuperLong3"
      local: Identifier[339,376] name="somethingSuperLongsomethingSuperLong3"
    source: Literal[383,439] value="somethingSuperLongsomethingSuperLongsomethingSuperLong" raw="'somethingSuperLongsomethingSuperLongsomethingSuperLong'"
```

## prints {"mode":"beautify"}: code

```
import somethingSuperLongsomethingSuperLong from "somethingSuperLongsomethingSuperLongsomethingSuperLong";
import {
  somethingSuperLongsomethingSuperLong1
} from "somethingSuperLongsomethingSuperLongsomethingSuperLong";
import a,
{
  somethingSuperLongsomethingSuperLong2
} from "somethingSuperLongsomethingSuperLongsomethingSuperLong";
import {
  a2,
  somethingSuperLongsomethingSuperLong3
} from "somethingSuperLongsomethingSuperLongsomethingSuperLong";
```

## prints {"mode":"minify"}: code

```
import somethingSuperLongsomethingSuperLong from"somethingSuperLongsomethingSuperLongsomethingSuperLong";import{somethingSuperLongsomethingSuperLong1}from"somethingSuperLongsomethingSuperLongsomethingSuperLong";import a,{somethingSuperLongsomethingSuperLong2}from"somethingSuperLongsomethingSuperLongsomethingSuperLong";import{a2,somethingSuperLongsomethingSuperLong3}from"somethingSuperLongsomethingSuperLongsomethingSuperLong";
```

## prints {"mode":"copy"}: code

```
import somethingSuperLongsomethingSuperLong from 'somethingSuperLongsomethingSuperLongsomethingSuperLong'
import {somethingSuperLongsomethingSuperLong1} from 'somethingSuperLongsomethingSuperLongsomethingSuperLong'
import a, {somethingSuperLongsomethingSuperLong2} from 'somethingSuperLongsomethingSuperLongsomethingSuperLong'
import {a2, somethingSuperLongsomethingSuperLong3} from 'somethingSuperLongsomethingSuperLongsomethingSuperLong'

```
