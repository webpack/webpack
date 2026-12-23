## tokenizes: tokens

```
enter:atx-heading[0,12] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,11] enter:chunk-text[2,11] enter:data[2,11] exit:data[2,11] exit:chunk-text[2,11] exit:atx-heading-text[2,11] exit:atx-heading[0,12] enter:atx-heading[12,25] enter:atx-heading-sequence[12,14] exit:atx-heading-sequence[12,14] enter:atx-heading-text[15,24] enter:chunk-text[15,24] enter:data[15,24] exit:data[15,24] exit:chunk-text[15,24] exit:atx-heading-text[15,24] exit:atx-heading[12,25] enter:atx-heading[25,39] enter:atx-heading-sequence[25,28] exit:atx-heading-sequence[25,28] enter:atx-heading-text[29,38] enter:chunk-text[29,38] enter:data[29,38] exit:data[29,38] exit:chunk-text[29,38] exit:atx-heading-text[29,38] exit:atx-heading[25,39] enter:atx-heading[39,54] enter:atx-heading-sequence[39,43] exit:atx-heading-sequence[39,43] enter:atx-heading-text[44,53] enter:chunk-text[44,53] enter:data[44,53] exit:data[44,53] exit:chunk-text[44,53] exit:atx-heading-text[44,53] exit:atx-heading[39,54] enter:atx-heading[54,70] enter:atx-heading-sequence[54,59] exit:atx-heading-sequence[54,59] enter:atx-heading-text[60,69] enter:chunk-text[60,69] enter:data[60,69] exit:data[60,69] exit:chunk-text[60,69] exit:atx-heading-text[60,69] exit:atx-heading[54,70] enter:atx-heading[70,87] enter:atx-heading-sequence[70,76] exit:atx-heading-sequence[70,76] enter:atx-heading-text[77,86] enter:chunk-text[77,86] enter:data[77,86] exit:data[77,86] exit:chunk-text[77,86] exit:atx-heading-text[77,86] exit:atx-heading[70,87] enter:paragraph[87,107] enter:chunk-text[87,106] enter:data[87,106] exit:data[87,106] exit:chunk-text[87,106] exit:paragraph[87,107] enter:line-ending-blank[107,108] exit:line-ending-blank[107,108] enter:atx-heading[108,143] enter:atx-heading-sequence[108,109] exit:atx-heading-sequence[108,109] enter:atx-heading-text[110,139] enter:chunk-text[110,139] enter:data[110,139] exit:data[110,139] exit:chunk-text[110,139] exit:atx-heading-text[110,139] exit:atx-heading[108,143] enter:line-ending-blank[143,144] exit:line-ending-blank[143,144] enter:paragraph[144,162] enter:chunk-text[144,161] enter:data[144,161] exit:data[144,161] exit:chunk-text[144,161] exit:paragraph[144,162] enter:line-ending-blank[162,163] exit:line-ending-blank[162,163] enter:atx-heading[163,165] enter:atx-heading-sequence[163,164] exit:atx-heading-sequence[163,164] exit:atx-heading[163,165] enter:line-ending-blank[165,166] exit:line-ending-blank[165,166] enter:atx-heading[166,201] enter:atx-heading-sequence[166,168] exit:atx-heading-sequence[166,168] enter:atx-heading-text[169,200] enter:chunk-text[169,200] enter:data[169,200] exit:data[169,200] exit:chunk-text[169,200] exit:atx-heading-text[169,200] exit:atx-heading[166,201] end=201
```

## parses: tree

```
Root[0,201]
  children[0]: Heading[0,12] value=1
    children: Text[2,11] value="Heading 1"
  children[1]: Heading[12,25] value=2
    children: Text[15,24] value="Heading 2"
  children[2]: Heading[25,39] value=3
    children: Text[29,38] value="Heading 3"
  children[3]: Heading[39,54] value=4
    children: Text[44,53] value="Heading 4"
  children[4]: Heading[54,70] value=5
    children: Text[60,69] value="Heading 5"
  children[5]: Heading[70,87] value=6
    children: Text[77,86] value="Heading 6"
  children[6]: Paragraph[87,107]
    children: Text[87,106] value="####### Paragraph 7"
  children[7]: Heading[108,143] value=1
    children: Text[110,139] value="Heading w/ a closing sequence"
  children[8]: Paragraph[144,162]
    children: Text[144,161] value="An empty heading:"
  children[9]: Heading[163,165] value=1
  children[10]: Heading[166,201] value=2
    children: Text[169,200] value="Heading w/ ## hashes ## inside#"
```

## prints {"mode":"beautify"}: code

```
# Heading 1

## Heading 2

### Heading 3

#### Heading 4

##### Heading 5

###### Heading 6

####### Paragraph 7

# Heading w/ a closing sequence

An empty heading:

# 

## Heading w/ ## hashes ## inside#
```

## prints {"mode":"copy"}: code

```
# Heading 1
## Heading 2
### Heading 3
#### Heading 4
##### Heading 5
###### Heading 6
####### Paragraph 7

# Heading w/ a closing sequence ##

An empty heading:

#

## Heading w/ ## hashes ## inside#

```
